export interface Hizmet{
    slug:string;
    baslik:string;
    kisa:string;
    seoBaslik:string;
    seoAciklama:string;
    giris:string;
    kapsam:string[];
    surec:string[];
}

export const hizmetler: Hizmet[] = [
    {
        slug: "villa-konut-projeleri",
		baslik: "Villa ve Konut Projeleri",
		kisa: "Kayseri ve çevresinde arsaya, yaşam biçiminize ve bütçenize göre tasarlanan müstakil ev ve villa projeleri.",
		seoBaslik: "Kayseri Villa ve Müstakil Ev Projeleri | EUA Mimarlık",
		seoAciklama: "Kayseri'de villa ve müstakil konut projeleri: arsa analizi, konsept tasarım, ruhsat ve uygulama projeleri tek elden.",
		giris: "Bir evi arsadan, güneşten ve içinde yaşayacak insanlardan başlayarak tasarlıyoruz. Talas'tan Erciyes eteklerine kadar Kayseri'nin iklimine ve imar koşullarına uygun, uzun yıllar keyifle yaşanacak konutlar üretiyoruz.",
		kapsam: [
			"Arsa ve imar durumu analizi",
			"Konsept tasarım ve 3B görselleştirme",
			"Mimari ruhsat projesi",
			"Uygulama ve detay projeleri",
			"Şantiye sürecinde mimari kontrol",
		],
		surec: [
			"Tanışma görüşmesi ve ihtiyaç listesi",
			"Arsa ziyareti ve imar araştırması",
			"Konsept seçenekleri ve revizyonlar",
			"Ruhsat ve uygulama projelerinin teslimi",
		],
    },
    {
		slug: "ic-mimarlik",
		baslik: "İç Mimarlık",
		kisa: "Konut ve iş yerleri için mekân kurgusu, malzeme seçimi ve uygulama projeleri.",
		seoBaslik: "Kayseri İç Mimarlık Hizmetleri | EUA Mimarlık",
		seoAciklama: "Kayseri'de konut, ofis ve mağazalar için iç mimari tasarım, malzeme seçimi, mobilya ve aydınlatma projeleri.",
		giris: "İç mekânda ışığı, malzemeyi ve kullanımı birlikte düşünüyoruz. Yeni bir ev, yenilenecek bir daire ya da bir iş yeri için bütüncül iç mimari çözümler sunuyoruz.",
		kapsam: [
			"Mekân kurgusu ve yerleşim planı",
			"Malzeme, renk ve doku seçimi",
			"Özel mobilya ve dolap tasarımı",
			"Aydınlatma projesi",
			"Uygulama çizimleri ve keşif listesi",
		],
		surec: [
			"Yerinde ölçü ve ihtiyaç analizi",
			"Konsept ve moodboard sunumu",
			"Detaylı uygulama projeleri",
			"Uygulama sürecinde takip",
		],
	},
    {
		slug: "ofis-ticari",
		baslik: "Ofis ve Ticari Yapılar",
		kisa: "Markanızı yansıtan, verimli çalışma ve satış alanları.",
		seoBaslik: "Kayseri Ofis ve Ticari Yapı Projeleri | EUA Mimarlık",
		seoAciklama: "Kayseri'de ofis, mağaza, showroom ve ticari yapılar için marka kimliğine uygun mimari ve iç mimari projeler.",
		giris: "Bir iş yeri, markanızın ziyaretçiyle ilk temas noktasıdır. Çalışanlar için verimli, müşteriler için akılda kalan ofis ve ticari mekânlar tasarlıyoruz.",
		kapsam: [
			"Ofis yerleşimi ve iş akışı planlaması",
			"Mağaza ve showroom tasarımı",
			"Cephe ve tabela düzenlemeleri",
			"Ticari yapı ruhsat projeleri",
		],
		surec: [
			"İş modeli ve ihtiyaçların belirlenmesi",
			"Yerleşim ve konsept önerileri",
			"Proje ve ruhsat süreçleri",
			"Uygulama takibi",
		],
	},
    {
		slug: "ruhsat-projesi",
		baslik: "Ruhsat Projeleri",
		kisa: "Melikgazi, Kocasinan ve Talas belediyelerine uygun mimari ruhsat projesi hazırlığı ve takibi.",
		seoBaslik: "Kayseri Mimari Ruhsat Projesi | Melikgazi, Kocasinan, Talas",
		seoAciklama: "Melikgazi, Kocasinan ve Talas belediyeleri için imar mevzuatına uygun mimari ruhsat projesi hazırlama ve onay takibi.",
		giris: "Ruhsat süreci, yapının en kritik bürokratik adımıdır. Kayseri'deki belediyelerin imar uygulamalarını bilerek projenizi hazırlıyor, onay sürecini sizin adınıza takip ediyoruz.",
		kapsam: [
			"İmar durumu ve çap incelemesi",
			"Planlı Alanlar İmar Yönetmeliği'ne uygun mimari proje",
			"Belediye başvurusu ve düzeltmelerin takibi",
			"Statik, mekanik ve elektrik ekipleriyle koordinasyon",
		],
		surec: [
			"İmar durumu belgesinin alınması",
			"Avan ve mimari proje çizimi",
			"Belediyeye teslim ve düzeltmeler",
			"Yapı ruhsatının alınması",
		],
	},
    {
		slug: "kentsel-donusum",
		baslik: "Kentsel Dönüşüm",
		kisa: "Riskli yapı sürecinden yeni binanın teslimine kadar mimari danışmanlık.",
		seoBaslik: "Kayseri Kentsel Dönüşüm Mimari Danışmanlık | EUA Mimarlık",
		seoAciklama: "Kayseri'de kentsel dönüşüm sürecinde riskli yapı tespitinden yeni bina projesine kadar mimari danışmanlık ve proje hizmetleri.",
		giris: "Kentsel dönüşüm; hak sahipleri, müteahhit ve belediye arasında dengeli yürütülmesi gereken uzun bir süreçtir. Mimari açıdan doğru kararlarla yeni binanızın hem güvenli hem değerli olmasını sağlıyoruz.",
		kapsam: [
			"Sürecin başında hak sahiplerine bilgilendirme",
			"Mevcut hakların korunduğu yeni yapı tasarımı",
			"Daire dağılımı ve kat planı alternatifleri",
			"Ruhsat ve uygulama projeleri",
		],
		surec: [
			"Riskli yapı tespiti sonrası ilk görüşme",
			"Hak sahipleriyle ihtiyaç toplantısı",
			"Proje alternatiflerinin sunumu",
			"Ruhsat ve uygulama projelerinin teslimi",
		],
	},
];