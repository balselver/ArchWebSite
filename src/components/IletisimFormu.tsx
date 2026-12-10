import { useState, type SubmitEvent } from "react"

interface Props {
	hizmetler: string[]
}

type Durum = "bos" | "gonderiliyor" | "basarili" | "hata"

const ADRES = "https://api.web3forms.com/submit"
const ANAHTAR = import.meta.env.PUBLIC_WEB3FORMS_KEY

// Tekrar eden Tailwind sınıfları
const etiketSinifi = "block text-xs uppercase tracking-[0.2em] text-gri"
const alanSinifi =
	"mt-2 w-full border border-cizgi bg-yuzey px-4 py-3 text-murekkep focus:border-marka focus:outline-2 focus:outline-marka"

export default function IletisimFormu({ hizmetler }: Props) {
	const [durum, setDurum] = useState<Durum>("bos")

	async function gonder(olay: SubmitEvent<HTMLFormElement>) {
		// Sayfanın yenilenmesini engelle
		olay.preventDefault()

		const form = olay.currentTarget
		// Formdaki alanları { name: "...", telefon: "..." } nesnesine çevir
		const veri = Object.fromEntries(new FormData(form))

		// E-posta isteğe bağlı: boşsa gönderme
		if (!veri.email) delete veri.email

		setDurum("gonderiliyor")

		try {
			const cevap = await fetch(ADRES, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				body: JSON.stringify(veri),
			})
			const sonuc = await cevap.json()

			if (!cevap.ok || !sonuc.success) throw new Error("Gönderilemedi")

			form.reset()
			setDurum("basarili")
		} catch {
			setDurum("hata")
		}
	}

	return (
		<form action={ADRES} method="post" onSubmit={gonder} className="grid gap-6 sm:grid-cols-2">
			{/* Web3Forms ayarları */}
			<input type="hidden" name="access_key" value={ANAHTAR ?? ""} />
			<input type="hidden" name="subject" value="Web sitesinden yeni mesaj" />
			<input type="hidden" name="from_name" value="EUA Mimarlık Web Sitesi" />
			{/* Bot tuzağı: ziyaretçi görmez, botlar işaretler */}
			<input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />

			<div>
				<label htmlFor="ad" className={etiketSinifi}>Ad Soyad *</label>
				<input id="ad" name="name" required maxLength={80} autoComplete="name" className={alanSinifi} />
			</div>

			<div>
				<label htmlFor="telefon" className={etiketSinifi}>Telefon *</label>
				<input id="telefon" name="telefon" type="tel" required maxLength={20} autoComplete="tel" className={alanSinifi} />
			</div>

			<div>
				<label htmlFor="eposta" className={etiketSinifi}>E-posta</label>
				<input id="eposta" name="email" type="email" maxLength={120} autoComplete="email" className={alanSinifi} />
			</div>

			<div>
				<label htmlFor="hizmet" className={etiketSinifi}>Konu</label>
				<select id="hizmet" name="hizmet" className={alanSinifi}>
					<option>Genel bilgi</option>
					{hizmetler.map((hizmet) => (
						<option key={hizmet}>{hizmet}</option>
					))}
				</select>
			</div>

			<div className="sm:col-span-2">
				<label htmlFor="mesaj" className={etiketSinifi}>Mesajınız *</label>
				<textarea id="mesaj" name="mesaj" rows={6} required maxLength={2000} className={alanSinifi} />
			</div>

			<div className="sm:col-span-2">
				<button
					type="submit"
					disabled={durum === "gonderiliyor"}
					className="bg-marka px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-zemin transition-colors hover:bg-vurgu disabled:opacity-50"
				>
					{durum === "gonderiliyor" ? "Gönderiliyor..." : "Mesajı Gönder"}
				</button>

				{/* aria-live: sonuç ekran okuyucuya da duyurulur */}
				<p aria-live="polite" className="mt-4 text-sm text-murekkep">
					{durum === "basarili" && "Teşekkürler, mesajınız bize ulaştı. En kısa sürede dönüş yapacağız."}
					{durum === "hata" && "Mesaj gönderilemedi. Lütfen tekrar deneyin ya da bizi telefonla arayın."}
				</p>
			</div>
		</form>
	)
}