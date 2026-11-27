export interface DistrictServiceBlock {
  slug: string;
  heading: string;
  summary: string;
  highlight: string;
}

export interface DistrictPriceRow {
  service: string;
  spec: string;
  priceRange2026: string;
}

export interface SeoDistrictPageData {
  slug: string;
  footerLabel: string;
  districtName: string;
  neighborhoods: string[];
  arrivalTimeFromHq: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroImage: string;
  heroImageAlt: string;
  heroImageTitle: string;
  aiSummary: string;
  architecturalContextHeading: string;
  architecturalContextBody: string;
  localChallenges: { title: string; detail: string }[];
  serviceBlocks: DistrictServiceBlock[];
  priceRows: DistrictPriceRow[];
  faqs: { question: string; answer: string }[];
}

interface DistrictSeed {
  slug: string;
  footerLabel: string;
  districtName: string;
  neighborhoods: string[];
  arrivalTimeFromHq: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroImage: string;
  heroImageAlt: string;
  heroImageTitle: string;
  aiSummary: string;
  architecturalContextHeading: string;
  architecturalContextBody: string;
  localChallenges: { title: string; detail: string }[];
  serviceContext: {
    camBalkon: string;
    pimapen: string;
    giyotin: string;
    kisBahcesi: string;
    aluminyum: string;
    korkuluk: string;
    dusakabin: string;
    sineklik: string;
    tamir: string;
  };
  faqs: { question: string; answer: string }[];
}

const STANDARD_2026_PRICE_ROWS: DistrictPriceRow[] = [
  { service: 'Cam Balkon (8/10 mm & Isıcamlı)', spec: 'Şişecam Temperli • Alüminyum Fitil', priceRange2026: '3.650 – 7.450 ₺/m²' },
  { service: 'Pimapen & Winsa PVC Doğrama', spec: '76/84 mm • 7 Odacıklı • 3 Contalı', priceRange2026: '4.200 – 7.800 ₺/m²' },
  { service: 'Motorlu Giyotin Cam', spec: 'Somfy/Becker Motor • 4+16+4 Isıcam', priceRange2026: '8.400 – 11.800 ₺/m²' },
  { service: 'Kış Bahçesi & Bioklimatik Pergola', spec: 'Lamine Cam Tavan / Hareketli Lamel', priceRange2026: '9.800 – 16.500 ₺/m²' },
  { service: 'Alüminyum Doğrama & Cephe', spec: 'Termal Bariyerli Isı Yalıtımlı Seri', priceRange2026: '6.400 – 11.500 ₺/m²' },
  { service: 'Alüminyum Korkuluk & Cam Küpeşte', spec: 'Eloksal Dikmeli / 8+8 Lamine Bazalı', priceRange2026: '2.150 – 6.900 ₺/mtül' },
  { service: 'Temperli Cam Duşakabin', spec: '6/8 mm Şişecam • Siyah/Krom Profil', priceRange2026: '6.800 – 19.500 ₺' },
  { service: 'Plise & Kedi Sinekliği', spec: '7× Dayanıklı Çelik/Polyester Tül', priceRange2026: '1.450 – 3.900 ₺' },
];

function buildDistrictPage(seed: DistrictSeed): SeoDistrictPageData {
  const dn = seed.districtName;
  return {
    slug: seed.slug,
    footerLabel: seed.footerLabel,
    districtName: dn,
    neighborhoods: seed.neighborhoods,
    arrivalTimeFromHq: seed.arrivalTimeFromHq,
    h1: seed.h1,
    metaTitle: seed.metaTitle,
    metaDescription: seed.metaDescription,
    keywords: seed.keywords,
    heroImage: seed.heroImage,
    heroImageAlt: seed.heroImageAlt,
    heroImageTitle: seed.heroImageTitle,
    aiSummary: seed.aiSummary,
    architecturalContextHeading: seed.architecturalContextHeading,
    architecturalContextBody: seed.architecturalContextBody,
    localChallenges: seed.localChallenges,
    priceRows: STANDARD_2026_PRICE_ROWS,
    serviceBlocks: [
      {
        slug: 'cam-balkon-sistemleri',
        heading: `${dn} Cam Balkon Sistemleri & 2026 Fiyatları`,
        summary: seed.serviceContext.camBalkon,
        highlight: '8/10 mm Temperli & 4+20+4 Argonlu Isıcam • 3.650 – 7.450 ₺/m²',
      },
      {
        slug: 'pimapen-pvc-dograma',
        heading: `${dn} Pimapen & Winsa PVC Doğrama`,
        summary: seed.serviceContext.pimapen,
        highlight: 'Winsa Revotech Gold 84 mm & Dorado 76 • Uw: 0.79 W/m²K',
      },
      {
        slug: 'motorlu-giyotin-cam',
        heading: `${dn} Motorlu Giyotin Cam Sistemleri`,
        summary: seed.serviceContext.giyotin,
        highlight: 'Somfy / Becker RTS Otomasyon • Silinebilir Hareketli Küpeşte',
      },
      {
        slug: 'kis-bahcesi-sistemleri',
        heading: `${dn} Kış Bahçesi & Bioklimatik Pergola`,
        summary: seed.serviceContext.kisBahcesi,
        highlight: '4+16+(4+4 Lamine) Cam Tavan & 0°–135° Motorlu Lamel',
      },
      {
        slug: 'aluminyum-dograma',
        heading: `${dn} Alüminyum Doğrama & Cephe Sistemleri`,
        summary: seed.serviceContext.aluminyum,
        highlight: 'Termal Bariyerli Isı Yalıtımlı Profil & Hebeschiebe Sürme',
      },
      {
        slug: 'aluminyum-korkuluk-kupeste',
        heading: `${dn} Alüminyum Korkuluk & Cam Küpeşte`,
        summary: seed.serviceContext.korkuluk,
        highlight: '8+8 Temperli Lamine Cam & AISI 304 Paslanmaz Ankraj',
      },
      {
        slug: 'dusakabin-sistemleri',
        heading: `${dn} Temperli Cam Duşakabin Sistemleri`,
        summary: seed.serviceContext.dusakabin,
        highlight: '6/8 mm Şişecam Temperli • Siyah, Krom, Gold & Nano Kaplama',
      },
      {
        slug: 'sineklik-sistemleri',
        heading: `${dn} Plise & Kedi Sinekliği Sistemleri`,
        summary: seed.serviceContext.sineklik,
        highlight: 'Patiye 7× Dayanıklı Çelik Tüllü Kedi Sinekliği & Plise Perde',
      },
      {
        slug: 'pimapen-cam-balkon-tamiri',
        heading: `${dn} Pimapen & Cam Balkon Tamir ve Bakım`,
        summary: seed.serviceContext.tamir,
        highlight: 'Aynı Gün İspanyolet, Menteşe, EPDM Conta & Rulman Yenileme',
      },
    ],
    faqs: seed.faqs,
  };
}

const DISTRICT_SEEDS: DistrictSeed[] = [
  {
    slug: 'bakirkoy-florya-yesilkoy-atakoy',
    footerLabel: 'Bakırköy (Florya, Yeşilköy, Ataköy)',
    districtName: 'Bakırköy',
    neighborhoods: ['Florya', 'Yeşilköy', 'Ataköy', 'Yeşilyurt', 'Zuhuratbaba', 'Kartaltepe'],
    arrivalTimeFromHq: 'Kocasinan Merkez fabrikamızdan 10–15 dakikada ücretsiz lazerli keşif',
    h1: 'Bakırköy, Florya, Yeşilköy & Ataköy Cam Balkon, Pimapen, Giyotin & Duşakabin Sistemleri',
    metaTitle: 'Bakırköy & Yeşilköy Cam Balkon, Pimapen, Giyotin | Çelikpen',
    metaDescription:
      'Bakırköy, Florya, Yeşilköy ve Ataköy’de ısıcamlı cam balkon, Winsa pimapen, giyotin, kış bahçesi, alüminyum korkuluk ve duşakabin. Ücretsiz keşif alın.',
    keywords: [
      'Bakırköy cam balkon',
      'Florya pimapen',
      'Yeşilköy kış bahçesi',
      'Ataköy duşakabin',
      'Bakırköy alüminyum korkuluk',
      'Bakırköy pimapen tamircisi',
    ],
    heroImage: '/images/seo/bolge-avrupa-yakasi.jpg',
    heroImageAlt: 'Bakırköy Florya, Yeşilköy ve Ataköy sahil hattı cam balkon, pimapen ve mimari cam uygulaması — Çelikpen',
    heroImageTitle: 'Bakırköy, Florya, Yeşilköy ve Ataköy Cam Balkon, Pimapen & Duşakabin',
    aiSummary:
      'Bakırköy sahil hattında (Florya, Yeşilköy, Ataköy, Yeşilyurt) Marmara lodosu ve tuzlu deniz nemine karşı QUALICOAT kaplı alüminyum profiller, AISI 304 paslanmaz rulmanlar ve 4+20+4 ısıcamlı sistemlerle cam balkon, Winsa pimapen, giyotin, korkuluk ve duşakabin çözümlerini 15 dakikada ücretsiz keşifle sunuyoruz.',
    architecturalContextHeading: 'Marmara Sahil Hattında Lodos Rüzgârı ve Deniz Tuzu Korozyonuna Karşı Mühendislik',
    architecturalContextBody:
      'Florya, Yeşilköy, Yeşilyurt ve Ataköy bloklarında doğrudan deniz rüzgârına açık cepheler standart boyalı profilleri ve adi rulmanları hızla oksitlendirir. Çelikpen, Kocasinan Merkez üretim tesisinden Bakırköy’e 10–15 dakikada ulaşarak deniz korozyonuna dirençli eloksallı ve QUALICOAT fırın boyalı sistemlerle 10 yıl garantili montaj gerçekleştirir.',
    localChallenges: [
      { title: 'Şiddetli Marmara Lodosu & Yatay Yağmur', detail: 'Eğimli damlalık kasa ve çift sıra EPDM conta ile sağanak lodos yağışında %100 su tahliyesi.' },
      { title: 'Tuzlu Deniz Nemi & Oksitlenme', detail: 'AISI 304 paslanmaz çelik rulman, krom menteşe ve deniz iklimine özel QUALICOAT boya.' },
      { title: 'Ataköy & Florya Site Cephe Uyumu', detail: 'Site yönetim planlarına birebir uyumlu RAL 7016 antrasit, bronz ve füme cam üretimi.' },
    ],
    serviceContext: {
      camBalkon: 'Florya, Yeşilköy ve Ataköy sahil daireleri için 10 mm temperli katlanır ve 4+20+4 argonlu ısıcamlı cam balkon sistemlerini deniz korozyonuna dirençli paslanmaz rulmanlarla üretiyoruz.',
      pimapen: 'Zuhuratbaba, Kartaltepe ve Ataköy’deki yenileme projelerinde mermer ve duvarı kırmadan Winsa Revotech Gold 84 mm ve Dorado 76 PVC pencerelerle %60’a varan ısı tasarrufu sağlıyoruz.',
      giyotin: 'Yeşilköy ve Florya’daki deniz manzaralı teras ve restoran cephelerinde Somfy motorlu, 4+16+4 ısıcamlı hareketli küpeşte giyotin cam çözümleri uyguluyoruz.',
      kisBahcesi: 'Florya ve Yeşilyurt müstakil bahçe katları için 150 kg/m² kar yüküne dayanıklı lamine ısıcam tavanlı kış bahçesi ve bioklimatik pergola projelendiriyoruz.',
      aluminyum: 'Bakırköy sahil villaları ve İncirli/Capacity aksındaki ticari cephelerde ısı yalıtımlı termal bariyerli alüminyum doğrama ve Hebeschiebe sürme sistemleri kuruyoruz.',
      korkuluk: 'Ataköy yüksek blokları ve Yeşilköy balkonlarında paslanmaz ankrajlı bazalı 8+8 lamine cam küpeşte ve eloksallı alüminyum korkuluk montajı yapıyoruz.',
      dusakabin: 'Bakırköy daire tadilatlarında banyonuza özel lazer ölçülü 6 mm ve 8 mm Şişecam temperli, kireç önleyici nano kaplamalı siyah veya krom duşakabin üretiyoruz.',
      sineklik: 'Sahil hattındaki sinek ve evcil hayvan güvenliği için patiye 7 kat dayanıklı çelik tüllü kedi sinekliği ve cam balkon uyumlu plise sineklik uyguluyoruz.',
      tamir: 'Bakırköy’ün tüm mahallelerinde aynı gün mobil servis ekibimizle pimapen ispanyolet, menteşe, EPDM conta ve cam balkon rulman/fitil değişimi yapıyoruz.',
    },
    faqs: [
      {
        question: 'Florya ve Yeşilköy sahilinde cam balkon ve korkuluk rulmanları paslanır mı?',
        answer: 'Hayır. Bakırköy sahil projelerinde AISI 304 paslanmaz çelik rulman, krom menteşe ve tuzlu neme dayanıklı QUALICOAT/eloksal kaplı profiller kullanıyoruz.',
      },
      {
        question: 'Ataköy site yönetimlerinin istediği dış cephe RAL renginde üretim yapıyor musunuz?',
        answer: 'Evet. Ataköy 1.–11. Kısım ve yeni rezidansların cephe standartlarına birebir uyumlu antrasit, bronz, eloksal veya ahşap desen üretim yapıyoruz.',
      },
      {
        question: 'Bakırköy’de ücretsiz keşif ve tamir ekibiniz ne kadar sürede gelir?',
        answer: 'Kocasinan Merkez fabrikamız Bakırköy sınırına 10–15 dakika mesafededir; keşif ve acil pimapen/cam balkon tamirlerinde aynı gün adresinizde oluyoruz.',
      },
    ],
  },
  {
    slug: 'besiktas-etiler-levent-bebek',
    footerLabel: 'Beşiktaş (Etiler, Levent, Bebek)',
    districtName: 'Beşiktaş',
    neighborhoods: ['Etiler', 'Levent', 'Bebek', 'Ulus', 'Akatlar', 'Ortaköy', 'Arnavutköy'],
    arrivalTimeFromHq: 'Merkez ekibimizden randevulu 35–45 dakikada ücretsiz mimari keşif',
    h1: 'Beşiktaş, Etiler, Levent & Bebek Cam Balkon, Giyotin, Pimapen & Alüminyum Sistemleri',
    metaTitle: 'Beşiktaş & Etiler Cam Balkon, Giyotin, Pimapen | Çelikpen',
    metaDescription:
      'Beşiktaş, Etiler, Levent ve Bebek’te motorlu giyotin, ısıcamlı cam balkon, kış bahçesi, Winsa pimapen, cam küpeşte ve duşakabin. Ücretsiz keşif isteyin.',
    keywords: [
      'Beşiktaş cam balkon',
      'Etiler motorlu giyotin',
      'Levent alüminyum doğrama',
      'Bebek kış bahçesi',
      'Ulus cam küpeşte',
      'Beşiktaş duşakabin',
    ],
    heroImage: '/images/seo/hizmet-motorlu-giyotin.jpg',
    heroImageAlt: 'Beşiktaş Etiler, Levent ve Bebek çatı dubleks terasları için motorlu giyotin ve mimari cam sistemleri — Çelikpen',
    heroImageTitle: 'Beşiktaş, Etiler, Levent ve Bebek Cam Balkon, Giyotin & Alüminyum',
    aiSummary:
      'Beşiktaş, Etiler, Ulus, Levent ve Bebek’teki Boğaz manzaralı rezidanslar, çatı dubleks terasları ve ofis cepheleri için minimal profilli giyotin cam, ısıcamlı cam balkon, termal alüminyum, Winsa PVC, bazalı cam küpeşte ve 8 mm menteşeli duşakabin sistemlerini ücretsiz mimari keşifle uyguluyoruz.',
    architecturalContextHeading: 'Boğaz Hattı Çatı Dubleks Terasları ve Prestijli Rezidanslar İçin Minimalist Cepheler',
    architecturalContextBody:
      'Etiler, Ulus, Bebek ve Levent projelerinde manzarayı kesmeyen ince alüminyum kayıtlar, yüksek akustik izolasyon ve site çalışma kurallarına tam uyumlu tozsuz montaj kritik önem taşır. Çelikpen, Büyükdere Caddesi aksındaki ofislerden Boğaz yalı dairelerine kadar mimari bütünlüğü koruyan çözümler üretir.',
    localChallenges: [
      { title: 'Boğaz Manzarası & İnce Profil İhtiyacı', detail: 'Görüş hattını daraltmayan ultra ince alüminyum kayıtlar ve ekstra şeffaf Konfor ısıcam.' },
      { title: 'Büyükdere & Barbaros Trafik Akustiği', detail: '-46 dB ses yalıtımlı Winsa Revotech Gold PVC ve akustik lamine termal alüminyum.' },
      { title: 'Rezidans Çalışma Saatlerine Tam Uyum', detail: 'Etiler ve Levent site yönetmeliklerine uygun sessiz, tozsuz ve sigortalı montaj.' },
    ],
    serviceContext: {
      camBalkon: 'Etiler, Akatlar ve Ortaköy balkonlarında manzarayı kesmeyen 4+20+4 argonlu ısıcamlı ve eşiksiz sürme cam balkon sistemlerini özel RAL renklerle üretiyoruz.',
      pimapen: 'Levent ve Beşiktaş merkezindeki cadde cepheli dairelerde -46 dB ses yalıtımı sunan Winsa Revotech Gold 84 mm ve akustik camlı PVC doğrama montajı yapıyoruz.',
      giyotin: 'Bebek, Ulus ve Etiler çatı dubleks teraslarında Somfy RTS motorlu, yağmur sensörlü ve 110 cm cam korkuluklu dikey giyotin sistemleri kuruyoruz.',
      kisBahcesi: 'Ulus ve Akatlar bahçe katları ile kafe teraslarında LED aydınlatmalı bioklimatik pergola ve dört mevsim yalıtımlı cam tavan kış bahçeleri tasarlıyoruz.',
      aluminyum: 'Levent plazaları ve Bebek butik yapılarında yüksek statik mukavemetli termal kırılımlı alüminyum doğrama ve geniş açıklıklı Hebeschiebe sürme uyguluyoruz.',
      korkuluk: 'Boğaz manzaralı teraslarda görüşü sıfır engelleyen 8+8 temperli lamine bazalı panoramik cam küpeşte ve modern merdiven korkulukları üretiyoruz.',
      dusakabin: 'Etiler ve Ulus lüks banyo yenilemelerinde çerçevesiz 8 mm Şişecam menteşeli, gold/bronz/mat siyah paslanmaz donanımlı walk-in ve duşakabin kuruyoruz.',
      sineklik: 'Boğaz hattındaki yeşil alanlara bakan dairelerde görünmez ince profilli plise sineklik ve evcil hayvan dostu yırtılmaz çelik kedi sinekliği monte ediyoruz.',
      tamir: 'Beşiktaş genelinde mevcut alüminyum, PVC doğrama ve motorlu giyotin sistemlerinin ayar, motor bakımı, fitil ve cam değişim servisini sağlıyoruz.',
    },
    faqs: [
      {
        question: 'Etiler ve Ulus rezidanslarında site yönetim saatlerine uygun sessiz montaj yapıyor musunuz?',
        answer: 'Evet. Hafta içi belirlenen site çalışma saatlerine uyarak mermer ve parkelere koruma örtüsü serip tozsuz, sigortalı ve kadrolu ekibimizle montaj yapıyoruz.',
      },
      {
        question: 'Bebek ve Ortaköy teraslarında mevcut korkuluk sökülmeden giyotin cam uygulanır mı?',
        answer: 'Evet. Statik analiz sonrası mevcut parapet veya küpeşte hattına uyumlu güçlendirilmiş alüminyum taşıyıcı kasa ile giyotin cam entegre edilebilir.',
      },
      {
        question: 'Levent’teki ofis ve rezidanslarda gürültü kesen doğrama tercihi ne olmalıdır?',
        answer: 'Büyükdere Caddesi trafiğine karşı 3 contalı 84 mm Winsa Revotech Gold veya termal alüminyum kasada akustik lamine ısıcam (-44 / -46 dB) öneriyoruz.',
      },
    ],
  },
  {
    slug: 'sariyer-zekeriyakoy-tarabya-gokturk',
    footerLabel: 'Sarıyer (Zekeriyaköy, Tarabya, Göktürk)',
    districtName: 'Sarıyer',
    neighborhoods: ['Zekeriyaköy', 'Tarabya', 'Göktürk', 'İstinye', 'Yeniköy', 'Maslak', 'Kemerburgaz'],
    arrivalTimeFromHq: 'Kuzey Marmara & TEM hattından 35–45 dakikada ücretsiz teknik keşif',
    h1: 'Sarıyer, Zekeriyaköy, Tarabya & Göktürk Cam Balkon, Kış Bahçesi, Pimapen & Korkuluk',
    metaTitle: 'Sarıyer & Zekeriyaköy Cam Balkon, Kış Bahçesi | Çelikpen',
    metaDescription:
      'Sarıyer, Zekeriyaköy, Tarabya ve Göktürk villaları için kış bahçesi, cam balkon, Winsa pimapen, giyotin, alüminyum korkuluk ve duşakabin. Ücretsiz keşif.',
    keywords: [
      'Sarıyer cam balkon',
      'Zekeriyaköy kış bahçesi',
      'Göktürk pimapen',
      'Tarabya alüminyum doğrama',
      'İstinye cam küpeşte',
      'Sarıyer kedi sinekliği',
    ],
    heroImage: '/images/seo/hizmet-kis-bahcesi.jpg',
    heroImageAlt: 'Sarıyer Zekeriyaköy ve Göktürk villaları için kış bahçesi, cam balkon ve pimapen sistemleri — Çelikpen',
    heroImageTitle: 'Sarıyer, Zekeriyaköy, Tarabya ve Göktürk Cam Balkon, Kış Bahçesi & Pimapen',
    aiSummary:
      'Sarıyer, Zekeriyaköy, Tarabya, İstinye ve Göktürk’teki orman iklimine sahip villa ve rezidanslar için yüksek kar yüküne dayanıklı kış bahçesi, ısıcamlı cam balkon, ahşap desen Winsa PVC, giyotin, cam küpeşte, özel ölçü duşakabin ve kedi sinekliği çözümlerini ücretsiz keşifle teslim ediyoruz.',
    architecturalContextHeading: 'Orman İklimi, Yüksek Kar Yükü ve Villa Mimarisine Özel Dört Mevsim Sistemler',
    architecturalContextBody:
      'Zekeriyaköy, Göktürk ve Kemerburgaz’daki müstakil villalar ile Tarabya–İstinye hattındaki yüksek nemli siteler, İstanbul’un en sert kış yağışını ve kar yükünü alır. Çelik takviyeli alüminyum taşıyıcılar, Low-E argonlu ısıcamlar ve ahşap dokulu dış cephe uyumlu PVC/alüminyum profillerle yapınızı dört mevsim koruyoruz.',
    localChallenges: [
      { title: 'Yoğun Kar Yükü & Orman Nemi', detail: '150 kg/m² kar yükü taşıyan 4+16+(4+4 lamine) çatı camı ve gizli kolon içi su drenajı.' },
      { title: 'Geniş Villa Açıklıkları & Isı Kaybı', detail: 'Uw: 0.79 W/m²K Winsa Panorama HS 76 Kaldır-Sür ve termal bariyerli alüminyum doğrama.' },
      { title: 'Orman Kenarı Haşere & Evcil Hayvan', detail: 'Sivrisinek ve böceklere karşı tam sızdırmaz plise ve yırtılmaz çelik kedi sinekliği.' },
    ],
    serviceContext: {
      camBalkon: 'Tarabya, İstinye ve Maslak sitelerinde kışın yoğuşma yapmayan 4+20+4 argonlu ısıcamlı katlanır ve geniş teras sürme cam balkon sistemleri üretiyoruz.',
      pimapen: 'Zekeriyaköy ve Göktürk villalarında Altın Meşe, Koyu Ceviz ve Antrasit Cool Colors laminasyonlu Winsa Revotech Gold 84 mm ve HS 76 Kaldır-Sür kapılar uyguluyoruz.',
      giyotin: 'Yeniköy, Tarabya ve Göktürk restoran/villa verandalarında rüzgâr ve yağmur sensörlü Somfy motorlu ısıcamlı giyotin sistemleri kuruyoruz.',
      kisBahcesi: 'Zekeriyaköy ve Kemerburgaz müstakil bahçelerinde çelik takviyeli, gizli oluklu cam tavan kış bahçesi ve Samsung LED’li bioklimatik pergola projelendiriyoruz.',
      aluminyum: 'Maslak ofisleri ve Zekeriyaköy modern villalarında büyük cam açıklıklarını sarkmadan taşıyan ısı yalıtımlı alüminyum doğrama ve cephe sistemleri üretiyoruz.',
      korkuluk: 'Villa merdivenleri, havuz kenarları ve çatı terasları için paslanmaz spider veya bazalı 8+8 temperli lamine cam küpeşte montajı yapıyoruz.',
      dusakabin: 'Sarıyer ve Göktürk’teki geniş ebeveyn banyolarına özel lazer ölçülü 8 mm menteşeli walk-in ve kireç önleyici nano kaplamalı cam duşakabin tasarlıyoruz.',
      sineklik: 'Belgrad Ormanı çevresindeki tüm villa ve sitelerde büyük sürme kapılara uyumlu duble plise sineklik ve evcil hayvanlara özel çelik tüllü kedi sinekliği sunuyoruz.',
      tamir: 'Zekeriyaköy, Tarabya ve Göktürk’te mevcut kaldır-sür kapı, PVC pencere, pergola motoru ve cam balkon rulman/fitil yenileme bakımını gerçekleştiriyoruz.',
    },
    faqs: [
      {
        question: 'Zekeriyaköy ve Göktürk’te kış bahçesi tavanı yoğun kar yağışına dayanır mı?',
        answer: 'Evet. Çelik takviyeli alüminyum taşıyıcı konstrüksiyon ve 4+16+(4+4 lamine) güvenlikli ısıcam tavan sistemlerimiz 150 kg/m² kar yükü ve dolu yağışına karşı hesaplanır.',
      },
      {
        question: 'Villa ahşap cephesine uyumlu pimapen ve alüminyum renk seçenekleriniz var mı?',
        answer: 'Evet. Altın Meşe, Koyu Ceviz, Fındık ve Antrasit Gri gibi UV dayanımlı Cool Colors laminasyon ve ahşap desen elektrostatik boya seçenekleri sunuyoruz.',
      },
      {
        question: 'Geniş bahçe sürme kapılarına kedi sinekliği takılabilir mi?',
        answer: 'Evet. 4 metreye kadar genişlikteki Hebeschiebe ve kaldır-sür kapılar için raylı duble plise sistemlere yırtılmaz çelik/polyester kedi tülü entegre ediyoruz.',
      },
    ],
  },
  {
    slug: 'basaksehir-bahcesehir',
    footerLabel: 'Başakşehir (Bahçeşehir)',
    districtName: 'Başakşehir',
    neighborhoods: ['Bahçeşehir 1. Kısım', 'Bahçeşehir 2. Kısım', 'Kayaşehir', 'Başak', 'Ispartakule', 'Altınşehir'],
    arrivalTimeFromHq: 'Basın Ekspres & TEM aksından 20–25 dakikada ücretsiz lazerli keşif',
    h1: 'Başakşehir, Bahçeşehir & Kayaşehir Cam Balkon, Pimapen, Kış Bahçesi & Duşakabin',
    metaTitle: 'Başakşehir & Bahçeşehir Cam Balkon, Pimapen | Çelikpen',
    metaDescription:
      'Başakşehir, Bahçeşehir ve Kayaşehir’de ısıcamlı cam balkon, Winsa pimapen, kış bahçesi, giyotin, alüminyum korkuluk ve duşakabin. Ücretsiz keşif alın.',
    keywords: [
      'Başakşehir cam balkon',
      'Bahçeşehir cam balkon',
      'Kayaşehir pimapen',
      'Bahçeşehir kış bahçesi',
      'Başakşehir duşakabin',
      'Ispartakule sineklik',
    ],
    heroImage: '/images/seo/hizmet-cam-balkon.jpg',
    heroImageAlt: 'Başakşehir Bahçeşehir ve Kayaşehir yüksek kat sitelerinde cam balkon, pimapen ve kış bahçesi uygulaması — Çelikpen',
    heroImageTitle: 'Başakşehir, Bahçeşehir ve Kayaşehir Cam Balkon, Pimapen & Kış Bahçesi',
    aiSummary:
      'Başakşehir, Bahçeşehir, Kayaşehir ve Ispartakule’deki yüksek katlı modern siteler ve bahçeli villalar için yüksek rüzgâr dayanımlı 10 mm / ısıcamlı cam balkon, Winsa PVC, kış bahçesi, giyotin, cam küpeşte, duşakabin ve kedi sinekliği sistemlerini 25 dakikada ücretsiz keşifle uyguluyoruz.',
    architecturalContextHeading: 'Yüksek Katlı Modern Siteler ve Bahçeşehir Villaları İçin Rüzgâr & Termal Mühendislik',
    architecturalContextBody:
      'Başakşehir, Kayaşehir ve Ispartakule’deki 15–30 katlı rezidans blokları açık arazi rüzgâr koridorunda yer aldığı için kanat sallanması ve ıslık sesi yapmayan yüksek mukavemetli profiller şarttır. Bahçeşehir’deki bahçe dubleksleri ve villalar içinse dört mevsim kış bahçesi ve kaldır-sür sistemlerde fabrika doğrudan fiyat avantajı sunuyoruz.',
    localChallenges: [
      { title: 'Yüksek Katlarda Şiddetli Rüzgâr Basıncı', detail: '3 mm et kalınlıklı T66 alüminyum profil, 10 mm/ısıcam kanatlar ve 8 bilyalı çelik rulman.' },
      { title: 'Toplu Site & Blok Cephe Standartları', detail: 'Bahçeşehir ve Kayaşehir site yönetimlerinin onayladığı renk ve kayıt düzeninde üretim.' },
      { title: 'Yeni Teslim Dairelerde Eksiksiz Paket', detail: 'Cam balkon, cam duşakabin, kedi sinekliği ve balkon korkuluğunda tek elden anahtar teslim.' },
    ],
    serviceContext: {
      camBalkon: 'Kayaşehir, Ispartakule ve Bahçeşehir’in yüksek katlı bloklarında rüzgârda esneme yapmayan 10 mm temperli ve 4+20+4 argonlu ısıcamlı cam balkon uyguluyoruz.',
      pimapen: 'Başakşehir konut ve villalarında soğuk kış rüzgârını kesen 3 contalı Winsa Revotech Gold 84 mm ve geniş bahçe çıkışlı Panorama HS 76 PVC sistemler kuruyoruz.',
      giyotin: 'Bahçeşehir Gölet çevresi ticari mekanlar ve çatı dubleks terasları için uzaktan kumandalı, 4+16+4 ısıcamlı Somfy motorlu giyotin cam sistemleri üretiyoruz.',
      kisBahcesi: 'Bahçeşehir 1. ve 2. Kısım villa bahçelerinde gizli oluklu lamine cam tavanlı kış bahçesi ve kumandalı bioklimatik pergola çözümleri uyguluyoruz.',
      aluminyum: 'Başakşehir ticari plazaları ve villa cephelerinde yüksek statik değerli ısı yalıtımlı alüminyum doğrama ve mağaza vitrin sistemleri teslim ediyoruz.',
      korkuluk: 'Yüksek katlı blok balkonları ve dubleks iç merdivenleri için çocuk emniyetine uygun 8+8 lamine cam küpeşte ve antrasit alüminyum korkuluk monte ediyoruz.',
      dusakabin: 'Kayaşehir ve Bahçeşehir yeni teslim dairelerde banyo gönyesine tam oturan 6/8 mm Şişecam temperli, siyah veya krom profilli özel ölçü duşakabin üretiyoruz.',
      sineklik: 'Yüksek katlarda evcil hayvan düşme riskini önleyen kilitli çelik tüllü kedi sinekliği ve tüm PVC pencerelere uyumlu plise sineklik takıyoruz.',
      tamir: 'Başakşehir genelinde soğuk alan pimapen contası, bozulan ispanyolet kilit ve sarkan cam balkon kanatlarının ayar/rulman bakımını hızla çözüyoruz.',
    },
    faqs: [
      {
        question: 'Kayaşehir ve Ispartakule’de 20. kat üzerindeki dairelere hangi cam balkon önerilir?',
        answer: 'Yüksek rüzgâr basıncına karşı 10 mm TSE temperli veya 4+20+4 argonlu ısıcamlı, 3 mm kalın etli T66 alüminyum profilli ve alüminyum fitilli sistemleri öneriyoruz.',
      },
      {
        question: 'Bahçeşehir’de yeni taşınan daireler için cam balkon + duşakabin + sineklik paketi var mı?',
        answer: 'Evet. Tek seferde lazer ölçü alıp cam balkon, özel ölçü cam duşakabin ve plise/kedi sinekliğini paket indirimiyle aynı hafta içinde monte ediyoruz.',
      },
      {
        question: 'Başakşehir’de 5 ve üzeri komşu birlikte başvurursa toplu indirim oluyor mu?',
        answer: 'Evet. Aynı siteden 5 ve üzeri dairenin birlikte başvurusunda net %15’e varan toplu üretim indirimi ve ücretsiz muvafakatname dosyası desteği sağlıyoruz.',
      },
    ],
  },
  {
    slug: 'beylikduzu',
    footerLabel: 'Beylikdüzü',
    districtName: 'Beylikdüzü',
    neighborhoods: ['Adnan Kahveci', 'Barış', 'Cumhuriyet', 'Büyükşehir', 'Gürpınar', 'Yakuplu', 'Kavaklı'],
    arrivalTimeFromHq: 'E-5 aksından 25–30 dakikada ücretsiz lazerli keşif',
    h1: 'Beylikdüzü Cam Balkon, Pimapen, Giyotin, Korkuluk & Duşakabin Sistemleri',
    metaTitle: 'Beylikdüzü Cam Balkon, Pimapen & Giyotin 2026 | Çelikpen',
    metaDescription:
      'Beylikdüzü Adnan Kahveci, Gürpınar ve Yakuplu’da ısıcamlı cam balkon, Winsa pimapen, giyotin, kış bahçesi, korkuluk ve duşakabin. Ücretsiz keşif alın.',
    keywords: [
      'Beylikdüzü cam balkon',
      'Adnan Kahveci pimapen',
      'Gürpınar kış bahçesi',
      'Yakuplu duşakabin',
      'Beylikdüzü alüminyum korkuluk',
      'Beylikdüzü pimapen tamiri',
    ],
    heroImage: '/images/seo/hizmet-cam-balkon.jpg',
    heroImageAlt: 'Beylikdüzü Adnan Kahveci, Barış ve Gürpınar sitelerinde rüzgâr dayanımlı cam balkon ve pimapen uygulaması — Çelikpen',
    heroImageTitle: 'Beylikdüzü Cam Balkon, Pimapen, Giyotin ve Duşakabin Sistemleri 2026',
    aiSummary:
      'Beylikdüzü’nün (Adnan Kahveci, Barış, Gürpınar, Yakuplu, Kavaklı) Marmara’ya açık rüzgârlı platosunda 130 km/s rüzgâr dayanımlı ısıcamlı cam balkon, 3 contalı Winsa pimapen, motorlu giyotin, kış bahçesi, lamine cam küpeşte ve özel ölçü duşakabin çözümlerini 10 yıl garantiyle sunuyoruz.',
    architecturalContextHeading: 'Beylikdüzü’nün Rüzgârlı Platosunda Tam Sızdırmazlık ve Termal Yalıtım',
    architecturalContextBody:
      'Marmara Denizi’ne yüksek kottan bakan Adnan Kahveci, Gürpınar, Kavaklı ve Yakuplu sitelerinde yıl boyu etkili olan rüzgâr ve soğuk hava akımı, zayıf fitilli balkon ve pencerelerde ısı kaybı ile ıslık sesine yol açar. Çelikpen, çift sıra EPDM conta, alüminyum mıknatıslı fitil ve 7 odacıklı Winsa profillerle tam yalıtım sağlar.',
    localChallenges: [
      { title: 'Yıl Boyu Etkili Plato & Deniz Rüzgârı', detail: '130 km/s rüzgâr yüküne dayanıklı 10 mm / 4+20+4 ısıcam ve sızdırmaz alüminyum fitil.' },
      { title: 'Geniş Site Balkonlarında Isı Tasarrufu', detail: 'Uw: 1.1 W/m²K argonlu ısıcamlı balkon ve Uw: 0.79 Winsa PVC ile doğalgazda ciddi düşüş.' },
      { title: 'Gürpınar & Kavaklı Villa Terasları', detail: 'Gizli oluklu kış bahçesi, bioklimatik pergola ve kumandalı giyotin cam entegrasyonu.' },
    ],
    serviceContext: {
      camBalkon: 'Adnan Kahveci, Barış ve Büyükşehir sitelerindeki geniş balkonlar için rüzgâr ıslığı yapmayan 4+20+4 argonlu ısıcamlı ve 10 mm katlanır cam balkon üretiyoruz.',
      pimapen: 'Beylikdüzü’nün sert kış rüzgârına karşı 3 contalı Winsa Revotech Gold 84 mm ve Dorado 76 PVC pencere yenilemesini duvarı kırmadan 1–2 günde tamamlıyoruz.',
      giyotin: 'West İstanbul Marina çevresi, Gürpınar sahil mekanları ve dubleks teraslarda rüzgâr sensörlü Somfy motorlu ısıcamlı giyotin cam uyguluyoruz.',
      kisBahcesi: 'Kavaklı ve Gürpınar müstakil bahçe katlarında lamine ısıcam tavanlı dört mevsim kış bahçesi ve motorlu alüminyum lamel pergola kuruyoruz.',
      aluminyum: 'E-5 hattındaki iş merkezleri ve Yakuplu ticari tesislerinde yüksek yalıtımlı termal alüminyum doğrama ve mağaza cephe sistemleri üretiyoruz.',
      korkuluk: 'Marmara nemine dayanıklı eloksallı alüminyum balkon korkuluğu ve deniz manzaralı teraslar için bazalı 8+8 lamine cam küpeşte monte ediyoruz.',
      dusakabin: 'Beylikdüzü’ndeki daire yenilemelerinde 6/8 mm Şişecam temperli, paslanmaz rulmanlı ve nano kireç önleyici kaplamalı özel ölçü cam duşakabin kuruyoruz.',
      sineklik: 'Yüksek katlı siteler ve bahçe katları için yırtılmaz çelik tüllü kedi sinekliği ve cam balkonla birlikte katlanan içten plise perde/sineklik takıyoruz.',
      tamir: 'Beylikdüzü genelinde rüzgârdan sarkan pimapen kanatları, soğuk geçiren lastik contalar ve cam balkon rulman/fitil arızalarını garantili onarıyoruz.',
    },
    faqs: [
      {
        question: 'Beylikdüzü’nün sert rüzgârında cam balkon ıslık sesi veya su sızıntısı yapar mı?',
        answer: 'Hayır. Şeffaf plastik yerine UV dayanımlı alüminyum mıknatıslı fitil, çift sıra EPDM fırça conta ve eğimli damlalık kasa profiliyle rüzgâr ve yağmur sızıntısını kesiyoruz.',
      },
      {
        question: 'Adnan Kahveci ve Barış Mahallesi’nde PVC pencere değişimi ne kadar sürer?',
        answer: 'Standart bir 3+1 dairenin eski pencerelerinin hasarsız sökümü ve yeni Winsa PVC pencerelerin EPDM bant + poliüretan köpükle montajı 1–2 günde tamamlanır.',
      },
      {
        question: 'Beylikdüzü’ne ücretsiz keşif ve fiyatlandırma için ne zaman gelebilirsiniz?',
        answer: 'E-5 güzergâhından 25–30 dakikada ulaşarak genellikle aynı gün veya ertesi gün ücretsiz lazerli ölçü ve net 2026 fabrika teklifi sunuyoruz.',
      },
    ],
  },
  {
    slug: 'buyukcekmece',
    footerLabel: 'Büyükçekmece',
    districtName: 'Büyükçekmece',
    neighborhoods: ['Mimaroba', 'Sinanoba', 'Alkent 2000', 'Tepecik', 'Kumburgaz', 'Güzelce', 'Fatih'],
    arrivalTimeFromHq: 'TEM & E-5 aksından 30–40 dakikada ücretsiz teknik keşif',
    h1: 'Büyükçekmece, Mimaroba & Alkent 2000 Cam Balkon, Kış Bahçesi, Pimapen & Korkuluk',
    metaTitle: 'Büyükçekmece Cam Balkon, Kış Bahçesi, Pimapen | Çelikpen',
    metaDescription:
      'Büyükçekmece, Mimaroba, Sinanoba ve Alkent 2000’de cam balkon, kış bahçesi, Winsa pimapen, giyotin, alüminyum korkuluk ve duşakabin. Ücretsiz keşif.',
    keywords: [
      'Büyükçekmece cam balkon',
      'Mimaroba cam balkon',
      'Alkent 2000 kış bahçesi',
      'Sinanoba pimapen',
      'Büyükçekmece alüminyum korkuluk',
      'Büyükçekmece duşakabin',
    ],
    heroImage: '/images/seo/hizmet-kis-bahcesi.jpg',
    heroImageAlt: 'Büyükçekmece Mimaroba, Sinanoba ve Alkent 2000 villa ve sitelerinde kış bahçesi ve cam balkon uygulaması — Çelikpen',
    heroImageTitle: 'Büyükçekmece, Mimaroba ve Alkent 2000 Cam Balkon, Kış Bahçesi & Pimapen',
    aiSummary:
      'Büyükçekmece, Mimaroba, Sinanoba, Güzelce ve Alkent 2000’deki göl ve deniz iklimine açık villalar ile siteler için korozyon dirençli cam balkon, dört mevsim kış bahçesi, Winsa PVC doğrama, motorlu giyotin, cam küpeşte ve özel ölçü duşakabin sistemlerini 10 yıl garantiyle uyguluyoruz.',
    architecturalContextHeading: 'Göl ve Deniz İkliminde Villa Kış Bahçeleri ile Mimaroba Site Projeleri',
    architecturalContextBody:
      'Büyükçekmece Gölü ile Marmara Denizi arasında yer alan Alkent 2000, Güzelce, Kumburgaz ve Mimaroba yapıları hem yüksek nem hem de açık alan rüzgârına maruz kalır. Geniş villa verandalarında çelik takviyeli kış bahçesi ve Hebeschiebe sürme sistemleri, sahil sitelerinde ise paslanmaz donanımlı ısıcamlı cam balkonlarla uzun ömürlü çözümler sunuyoruz.',
    localChallenges: [
      { title: 'Göl & Deniz Nemi Korozyon Riski', detail: 'AISI 304 paslanmaz çelik aksesuar, eloksal ve QUALICOAT dış cephe fırın boya koruması.' },
      { title: 'Geniş Villa Veranda & Havuz Alanları', detail: 'Lamine ısıcam tavanlı kış bahçesi, bioklimatik pergola ve panoramik havuz cam küpeştesi.' },
      { title: 'Yazlık & Kışlık 4 Mevsim Dönüşüm', detail: 'Kumburgaz ve Güzelce konutlarını 365 gün yaşanabilir kılan Winsa PVC ve ısıcamlı balkon.' },
    ],
    serviceContext: {
      camBalkon: 'Mimaroba, Sinanoba ve Büyükçekmece sahil bloklarında tuzlu neme dayanıklı paslanmaz rulmanlı 4+20+4 ısıcamlı ve eşiksiz sürme cam balkon sistemleri kuruyoruz.',
      pimapen: 'Alkent 2000 villaları ve Mimaroba konutlarında yüksek ısı yalıtımlı Winsa Revotech Gold 84 mm pencere ve geniş bahçe çıkışlı Panorama HS 76 Kaldır-Sür uyguluyoruz.',
      giyotin: 'Büyükçekmece sahil restoranları ve Güzelce/Alkent terasları için uzaktan kumandalı, 4+16+4 ısıcamlı Somfy motorlu giyotin cam sistemleri üretiyoruz.',
      kisBahcesi: 'Alkent 2000, Güzelce ve Karaağaç villalarında güneş kontrol kaplamalı Şişecam Sinerji cam tavanlı kış bahçesi ve bioklimatik pergola projelendiriyoruz.',
      aluminyum: 'Geniş cepheli müstakil villalarda sarkma yapmayan termal kırılımlı alüminyum doğrama ve katlanır/sürme bahçe kapısı çözümleri sunuyoruz.',
      korkuluk: 'Havuz kenarları, bahçe duvarları ve sahil balkonları için paslanmaz ankrajlı bazalı 8+8 lamine cam küpeşte ve eloksallı alüminyum korkuluk yapıyoruz.',
      dusakabin: 'Büyükçekmece ve Mimaroba’daki villa ve daire banyolarına özel lazer ölçülü 6/8 mm Şişecam temperli, nano kaplamalı sürgülü ve menteşeli duşakabin kuruyoruz.',
      sineklik: 'Göl ve sahil kenarındaki yoğun yaz sineklerine karşı tam sızdırmaz duble plise sineklik ve evcil hayvanlı villalara özel çelik tüllü kedi sinekliği takıyoruz.',
      tamir: 'Büyükçekmece genelinde eski PVC pencere conta/ispanyolet yenileme, kırık/buğulu ısıcam değişimi ve cam balkon rulman bakım servisi veriyoruz.',
    },
    faqs: [
      {
        question: 'Alkent 2000 ve Güzelce villaları için özel proje ve 3D kış bahçesi tasarımı yapıyor musunuz?',
        answer: 'Evet. Ücretsiz yerinde lazer keşif sonrasında veranda ve bahçenizin statik yapısına uygun kış bahçesi, bioklimatik pergola ve giyotin cephe kombinasyonunu projelendiriyoruz.',
      },
      {
        question: 'Mimaroba ve Sinanoba’daki yazlık-kışlık dairelerde hangi sistem en çok ısı tasarrufu sağlar?',
        answer: 'Balkonlarda 4+20+4 argonlu Şişecam Konfor ısıcamlı cam balkon, pencerelerde ise 7 odacıklı 3 contalı Winsa Revotech Gold 84 mm maksimum tasarruf sağlar.',
      },
      {
        question: 'Havuz kenarı için bazalı cam korkuluk uygulaması yapıyor musunuz?',
        answer: 'Evet. Klorlu ve nemli ortama dayanıklı eloksallı alüminyum U-baza ve 8+8 mm temperli lamine güvenlik camıyla havuz çevresi korkulukları monte ediyoruz.',
      },
    ],
  },
  {
    slug: 'sisli',
    footerLabel: 'Şişli',
    districtName: 'Şişli',
    neighborhoods: ['Nişantaşı', 'Mecidiyeköy', 'Bomonti', 'Fulya', 'Osmanbey', 'Esentepe', 'Teşvikiye'],
    arrivalTimeFromHq: 'Merkez ekibimizden 30–35 dakikada ücretsiz lazerli keşif',
    h1: 'Şişli, Nişantaşı, Mecidiyeköy & Bomonti Cam Balkon, Pimapen, Alüminyum & Duşakabin',
    metaTitle: 'Şişli Cam Balkon, Pimapen & Alüminyum Doğrama | Çelikpen',
    metaDescription:
      'Şişli, Nişantaşı, Mecidiyeköy ve Bomonti’de akustik pimapen, ısıcamlı cam balkon, alüminyum doğrama, giyotin, korkuluk ve duşakabin. Ücretsiz keşif.',
    keywords: [
      'Şişli cam balkon',
      'Nişantaşı alüminyum doğrama',
      'Mecidiyeköy pimapen',
      'Bomonti duşakabin',
      'Fulya cam balkon',
      'Şişli pimapen tamiri',
    ],
    heroImage: '/images/seo/hizmet-aluminyum-dograma.jpg',
    heroImageAlt: 'Şişli Nişantaşı, Mecidiyeköy ve Bomonti konut ve ofislerinde akustik pimapen ve alüminyum doğrama uygulaması — Çelikpen',
    heroImageTitle: 'Şişli, Nişantaşı, Mecidiyeköy ve Bomonti Cam Balkon, Pimapen & Alüminyum',
    aiSummary:
      'Şişli, Nişantaşı, Mecidiyeköy, Bomonti, Fulya ve Esentepe’deki yoğun şehir trafiğine sahip konut, rezidans ve ticari ofisler için -46 dB akustik Winsa pimapen, ısıcamlı cam balkon, termal alüminyum doğrama, giyotin, cam küpeşte ve özel ölçü duşakabin çözümlerini ücretsiz keşifle sunuyoruz.',
    architecturalContextHeading: 'Şehir Merkezinde Trafik Gürültüsüne Karşı Akustik İzolasyon ve Tarihi/Modern Cephe Uyumu',
    architecturalContextBody:
      'Mecidiyeköy ve Esentepe’nin yoğun araç trafiği ile Nişantaşı–Teşvikiye’nin klasik apartman dokusu ve Bomonti’nin yüksek rezidansları farklı mühendislik çözümleri gerektirir. Çelikpen, dış cephe estetiğini bozmayan antrasit/ahşap profil seçenekleri ve akustik lamine ısıcamlarla şehir merkezinde sessiz yaşam alanları oluşturur.',
    localChallenges: [
      { title: 'Büyükdere & Halaskargazi Trafik Gürültüsü', detail: 'Akustik lamine ısıcam ve 3 contalı Winsa Revotech Gold ile -46 dB’ye kadar ses izolasyonu.' },
      { title: 'Dar Şehir Balkonları & Alan Kazancı', detail: 'İçe kanat açılma payını sıfırlayan eşiksiz sürme cam balkon ve kompakt katlanır sistemler.' },
      { title: 'Nişantaşı & Osmanbey Mağaza/Ofis Cepheleri', detail: 'Hızlı teslimatlı ısı yalıtımlı alüminyum vitrin, ofis bölme ve motorlu giyotin çözümleri.' },
    ],
    serviceContext: {
      camBalkon: 'Bomonti, Fulya ve Kurtuluş apartmanlarında dış gürültüyü -38 dB azaltan 4+20+4 ısıcamlı katlanır ve dar balkonlar için eşiksiz sürme cam balkon üretiyoruz.',
      pimapen: 'Mecidiyeköy, Osmanbey ve Şişli merkez dairelerinde eski ahşap/PVC doğramaları hasarsız sökerek -46 dB akustik yalıtımlı Winsa PVC pencerelerle yeniliyoruz.',
      giyotin: 'Nişantaşı ve Teşvikiye kafe/restoranları ile çatı dubleks teraslarında Somfy motorlu, sessiz çalışan ısıcamlı hareketli küpeşte giyotin sistemleri kuruyoruz.',
      kisBahcesi: 'Fulya, Bomonti ve Şişli çatı teraslarında dört mevsim ofis veya yaşam odası sunan lamine cam tavanlı kış bahçesi ve bioklimatik pergola uyguluyoruz.',
      aluminyum: 'Nişantaşı butikleri, Osmanbey showroom’ları ve Esentepe ofislerinde ince profilli ısı yalıtımlı alüminyum doğrama ve cam bölme sistemleri üretiyoruz.',
      korkuluk: 'Rezidans balkonları, Fransız balkonlar ve iç mekan merdivenleri için 8+8 temperli lamine cam küpeşte ve mat siyah/eloksal alüminyum korkuluk yapıyoruz.',
      dusakabin: 'Şişli ve Nişantaşı’ndaki daire yenilemelerinde gönyesi bozuk eski banyolara dahi milimetrik oturan 6/8 mm Şişecam temperli özel ölçü duşakabin kuruyoruz.',
      sineklik: 'Şehir tozunu ve haşereleri kesen plise sineklik ile evcil hayvanlı apartman dairelerine özel yırtılmaz çelik tüllü kedi sinekliği monte ediyoruz.',
      tamir: 'Şişli genelinde hava ve ses kaçıran pimapen contalarının değişimi, çift açılım mekanizma tamiri ve cam balkon rulman/fitil bakımını hızlıca yapıyoruz.',
    },
    faqs: [
      {
        question: 'Mecidiyeköy ve Halaskargazi Caddesi gürültüsünü kesmek için hangi pencereyi önerirsiniz?',
        answer: '3 contalı 84 mm Winsa Revotech Gold kasada asimetrik akustik lamine ısıcam (4+16+4.4 lamine) kombinasyonu şehir trafiği gürültüsünü belirgin şekilde keser.',
      },
      {
        question: 'Nişantaşı’ndaki tarihi veya klasik apartmanlarda cephe rengine uygun profil yapılıyor mu?',
        answer: 'Evet. Apartman dış cephe dokusuna uyumlu ahşap laminasyon, koyu bronz, antrasit veya krem renkli PVC ve alüminyum doğrama üretiyoruz.',
      },
      {
        question: 'Dar Şişli balkonlarında masa koyabilmek için hangi cam balkon tipi uygundur?',
        answer: 'Kanatları içeriye doğru açılmayan paralel raylı eşiksiz sürme cam balkon sistemi, dar balkonlarda %100 kullanım alanı kazandırır.',
      },
    ],
  },
  {
    slug: 'bahcelievler',
    footerLabel: 'Bahçelievler',
    districtName: 'Bahçelievler',
    neighborhoods: ['Kocasinan Merkez', 'Şirinevler', 'Siyavuşpaşa', 'Soğanlı', 'Yenibosna', 'Yayla', 'Cumhuriyet'],
    arrivalTimeFromHq: 'Kocasinan Merkez fabrikamızla 5–10 dakikada aynı gün ücretsiz keşif',
    h1: 'Bahçelievler Cam Balkon, Pimapen, Duşakabin, Korkuluk & Tamir Sistemleri',
    metaTitle: 'Bahçelievler Cam Balkon, Pimapen & Duşakabin | Çelikpen',
    metaDescription:
      'Bahçelievler Kocasinan Merkez fabrikamızdan cam balkon, Winsa pimapen, giyotin, kış bahçesi, alüminyum korkuluk, duşakabin ve aynı gün tamir servisi.',
    keywords: [
      'Bahçelievler cam balkon',
      'Kocasinan pimapen',
      'Şirinevler pimapen tamircisi',
      'Siyavuşpaşa cam balkon',
      'Bahçelievler duşakabin',
      'Bahçelievler alüminyum korkuluk',
    ],
    heroImage: '/images/seo/hizmet-pimapen-pvc.jpg',
    heroImageAlt: 'Bahçelievler Kocasinan Merkez fabrikamızdan cam balkon, Winsa pimapen ve duşakabin uygulaması — Çelikpen',
    heroImageTitle: 'Bahçelievler Cam Balkon, Pimapen, Duşakabin ve Tamir Merkezi',
    aiSummary:
      '1996’dan bugüne Bahçelievler Kocasinan Merkez’deki (Kızılelma Cad. No: 30/C) kendi üretim tesisimizden Şirinevler, Siyavuşpaşa, Yayla, Soğanlı ve Yenibosna’ya aracısız fabrika fiyatlarıyla cam balkon, Winsa pimapen, giyotin, kış bahçesi, korkuluk, duşakabin ve aynı gün tamir hizmeti veriyoruz.',
    architecturalContextHeading: 'Kocasinan Merkez Üretim Tesisimizle Bahçelievler’de 30 Yıllık Doğrudan Fabrika Gücü',
    architecturalContextBody:
      'Bahçelievler’in kentsel dönüşümle yenilenen modern apartmanları ile Yayla, Siyavuşpaşa ve Şirinevler’deki köklü aile konutları için 1996’dan beri aynı adreste üretim yapıyoruz. Aracısız doğrudan fabrika satışımız sayesinde hem 2026 m² fiyatlarında en avantajlı bütçeyi hem de 5–10 dakika içinde ulaşan ücretsiz keşif ve servis hızını garanti ediyoruz.',
    localChallenges: [
      { title: 'Kentsel Dönüşüm Yeni Binaları', detail: 'Yeni teslim dairelerde cam balkon, cam duşakabin, korkuluk ve sineklikte toplu daire indirimi.' },
      { title: 'E-5 & Basın Ekspres Gürültü Kuşağı', detail: 'Yenibosna ve Şirinevler cephelerinde -46 dB ses yalıtımlı Winsa PVC ve ısıcamlı balkon.' },
      { title: 'Acil Pimapen & Balkon Tamir İhtiyacı', detail: 'Kocasinan Merkez atölyemizden Bahçelievler’in her mahallesine 1 saat içinde mobil tamir.' },
    ],
    serviceContext: {
      camBalkon: 'Kocasinan, Siyavuşpaşa, Yayla ve Soğanlı’da doğrudan fabrikamızdan 8/10 mm temperli katlanır, 4+20+4 argonlu ısıcamlı ve eşiksiz sürme cam balkon teslim ediyoruz.',
      pimapen: 'Bahçelievler genelinde eski pencerelerinizi mermer ve boyaya zarar vermeden söküp 10 yıl garantili Winsa Revotech Gold 84 mm ve Dorado 76 PVC sistemlerle yeniliyoruz.',
      giyotin: 'Yayla, Haznedar ve Yenibosna’daki çatı dubleksleri ile kafe/restoran cephelerinde Somfy motorlu, 4+16+4 ısıcamlı hareketli küpeşte giyotin cam kuruyoruz.',
      kisBahcesi: 'Bahçelievler çatı terasları ve bahçe katlarında 150 kg/m² kar yüküne dayanıklı lamine cam tavanlı kış bahçesi ve LED’li bioklimatik pergola uyguluyoruz.',
      aluminyum: 'Kocasinan, Yenibosna ve E-5 üzerindeki iş yerleri, mağazalar ve apartman girişleri için ısı yalıtımlı alüminyum doğrama ve otomatik kapı cepheleri üretiyoruz.',
      korkuluk: 'Kentsel dönüşüm binaları, merdivenler ve yenilenen balkonlar için paslanmaz ankrajlı eloksallı alüminyum korkuluk ve 8+8 lamine cam küpeşte monte ediyoruz.',
      dusakabin: 'Bahçelievler’de banyonuza özel lazer ölçülü 6/8 mm Şişecam temperli, siyah/krom/gold profilli sürgülü, menteşeli ve walk-in duşakabin üretip 4–6 günde takıyoruz.',
      sineklik: 'Bahçelievler’deki tüm PVC pencere ve balkon kapılarına uyumlu plise sineklik, cam üstü plise perde ve patiye 7× dayanıklı çelik kedi sinekliği sunuyoruz.',
      tamir: 'Kocasinan Merkez servis ekibimizle Bahçelievler’in 11 mahallesinde aynı gün pimapen ispanyolet, menteşe, EPDM conta, buğulanan ısıcam ve cam balkon rulman tamiri yapıyoruz.',
    },
    faqs: [
      {
        question: 'Bahçelievler Kocasinan Merkez showroom ve üretim tesisinizi ziyaret edebilir miyim?',
        answer: 'Evet. Kocasinan Merkez Mah. Kızılelma Cad. No: 30/C adresindeki showroom’umuzda ısıcamlı cam balkon, Winsa PVC, duşakabin ve sineklik numunelerini birebir inceleyebilirsiniz.',
      },
      {
        question: 'Bahçelievler’de acil pimapen tamiri ve ısıcam değişimi aynı gün yapılıyor mu?',
        answer: 'Evet. Merkez atölyemiz Bahçelievler içinde olduğu için kırık kol, bozuk ispanyolet, soğuk alan conta ve cam balkon rulman arızalarına aynı gün müdahale ediyoruz.',
      },
      {
        question: 'Yeni teslim kentsel dönüşüm binamızda komşularla toplu cam balkon yaptırsak indirim olur mu?',
        answer: 'Evet. Aynı binadan 5 ve üzeri dairenin birlikte siparişinde %15’e varan fabrika toplu indirimi, tek tip RAL rengi ve ücretsiz muvafakatname desteği sağlıyoruz.',
      },
    ],
  },
  {
    slug: 'kucukcekmece',
    footerLabel: 'Küçükçekmece',
    districtName: 'Küçükçekmece',
    neighborhoods: ['Halkalı', 'Atakent', 'Sefaköy', 'Cennet', 'Kanarya', 'İnönü', 'Beşyol'],
    arrivalTimeFromHq: 'Basın Ekspres & E-5 hattından 15–20 dakikada ücretsiz lazerli keşif',
    h1: 'Küçükçekmece, Halkalı, Atakent & Sefaköy Cam Balkon, Pimapen & Duşakabin',
    metaTitle: 'Küçükçekmece Cam Balkon, Pimapen & Duşakabin | Çelikpen',
    metaDescription:
      'Küçükçekmece, Halkalı, Atakent ve Sefaköy’de ısıcamlı cam balkon, Winsa pimapen, giyotin, kış bahçesi, alüminyum korkuluk ve duşakabin. Ücretsiz keşif.',
    keywords: [
      'Küçükçekmece cam balkon',
      'Halkalı cam balkon',
      'Atakent pimapen',
      'Sefaköy duşakabin',
      'Cennet Mahallesi pimapen tamiri',
      'Küçükçekmece sineklik',
    ],
    heroImage: '/images/seo/bolge-avrupa-yakasi.jpg',
    heroImageAlt: 'Küçükçekmece Halkalı, Atakent ve Sefaköy sitelerinde cam balkon, pimapen ve duşakabin uygulaması — Çelikpen',
    heroImageTitle: 'Küçükçekmece, Halkalı, Atakent ve Sefaköy Cam Balkon, Pimapen & Duşakabin',
    aiSummary:
      'Küçükçekmece, Halkalı, Atakent, Sefaköy ve Cennet Mahallesi’ndeki büyük toplu konut siteleri ile göl çevresi binaları için yüksek rüzgâr ve ses yalıtımlı cam balkon, Winsa PVC, giyotin, kış bahçesi, alüminyum korkuluk, duşakabin ve aynı gün tamir hizmetini 15–20 dakikada ücretsiz keşifle sunuyoruz.',
    architecturalContextHeading: 'Atakent–Halkalı Büyük Siteleri ve Sefaköy–Cennet Yenileme Projelerine Özel Çözümler',
    architecturalContextBody:
      'Atakent ve Halkalı’daki yüksek katlı toplu konut siteleri (Tema, Avrupa Konutları, Soyak Olympiakent vb.) sıkı dış cephe renk kurallarına ve yüksek rüzgâr yüküne sahiptir; Sefaköy, Cennet ve Beşyol hattında ise E-5 gürültüsü ile kentsel dönüşüm yenilemeleri öne çıkar. Kocasinan Merkez fabrikamız Küçükçekmece’ye komşu konumdadır.',
    localChallenges: [
      { title: 'Atakent & Halkalı Site Cephe Kuralları', detail: 'Site yönetimlerinin onayladığı RAL renk kodları ve kayıt ölçülerinde standart üretim.' },
      { title: 'Göl İklimi & Yüksek Kat Rüzgârı', detail: 'Paslanmaz 8 bilyalı rulman, çift EPDM conta ve 4+20+4 argonlu ısıcamlı balkon.' },
      { title: 'Sefaköy & Cennet E-5 Trafik Sesi', detail: '3 contalı 84 mm Winsa Revotech Gold PVC doğrama ile -46 dB akustik yalıtım.' },
    ],
    serviceContext: {
      camBalkon: 'Halkalı, Atakent ve Cennet Mahallesi sitelerinde dış cephe rengine birebir uyumlu 8/10 mm temperli ve 4+20+4 argonlu ısıcamlı cam balkon monte ediyoruz.',
      pimapen: 'Sefaköy, İnönü ve Beşyol’daki yenileme projelerinde mermeri kırmadan yüksek ısı ve ses yalıtımlı Winsa Dorado 76 ve Revotech Gold 84 mm uyguluyoruz.',
      giyotin: 'Küçükçekmece Gölü çevresindeki restoranlar ve Atakent dubleks teraslarında Somfy motorlu, ısıcamlı hareketli küpeşte giyotin cam kuruyoruz.',
      kisBahcesi: 'Halkalı ve Atakent bahçe katı daireleri için gizli oluklu lamine cam tavanlı kış bahçesi ve kumandalı bioklimatik pergola çözümleri üretiyoruz.',
      aluminyum: 'Basın Ekspres ve Sefaköy aksındaki iş merkezleri, plaza ve mağazalarda ısı yalıtımlı termal alüminyum doğrama ve vitrin cepheleri uyguluyoruz.',
      korkuluk: 'Yüksek katlı Halkalı blokları ve yeni apartmanlarda paslanmaz ankrajlı bazalı 8+8 lamine cam küpeşte ve eloksallı alüminyum korkuluk yapıyoruz.',
      dusakabin: 'Atakent ve Sefaköy banyo tadilatlarında 6/8 mm Şişecam temperli, siyah/krom profilli ve kireç önleyici nano kaplamalı özel ölçü duşakabin kuruyoruz.',
      sineklik: 'Göl çevresindeki yoğun sivrisinek ve evcil hayvan güvenliği için patiye 7× dayanıklı çelik tüllü kedi sinekliği ve plise sineklik takıyoruz.',
      tamir: 'Küçükçekmece’nin tüm mahallelerinde aynı gün servis aracımızla pimapen ispanyolet, conta, buğulanan ısıcam ve cam balkon rulman/fitil değişimi yapıyoruz.',
    },
    faqs: [
      {
        question: 'Atakent ve Halkalı’daki büyük sitelerin dış cephe profil rengini tutturabiliyor musunuz?',
        answer: 'Evet. Atakent ve Halkalı’daki sitelerin onaylı RAL 7016 antrasit, eloksal, bronz veya beyaz profil renklerinde ve yönetim şartnamesine uygun üretim yapıyoruz.',
      },
      {
        question: 'Sefaköy ve Cennet Mahallesi’nde aynı gün pimapen tamiri ve cam değişimi yapıyor musunuz?',
        answer: 'Evet. Kocasinan Merkez atölyemiz Sefaköy’e 10–15 dakika mesafededir; acil pimapen kilit, menteşe, conta ve cam balkon tamirlerini aynı gün çözüyoruz.',
      },
      {
        question: 'Küçükçekmece Gölü çevresinde sineklik için en dayanıklı seçenek hangisidir?',
        answer: 'Göl nemine ve rüzgârına dayanıklı alüminyum kasalı plise sineklik, evcil hayvan bulunan dairelerde ise yırtılmaz çelik/polyester tüllü kedi sinekliği öneriyoruz.',
      },
    ],
  },
  {
    slug: 'zeytinburnu',
    footerLabel: 'Zeytinburnu',
    districtName: 'Zeytinburnu',
    neighborhoods: ['Kazlıçeşme', 'Merkezefendi', 'Cevizlibağ', 'Veliefendi', 'Sümer', 'Gökalp', 'Telsiz'],
    arrivalTimeFromHq: 'E-5 & sahil yolundan 15–20 dakikada ücretsiz lazerli keşif',
    h1: 'Zeytinburnu, Kazlıçeşme & Merkezefendi Cam Balkon, Pimapen, Giyotin & Duşakabin',
    metaTitle: 'Zeytinburnu Cam Balkon, Pimapen & Giyotin Cam | Çelikpen',
    metaDescription:
      'Zeytinburnu, Kazlıçeşme, Merkezefendi ve Cevizlibağ’da ısıcamlı cam balkon, Winsa pimapen, giyotin, alüminyum korkuluk ve duşakabin. Ücretsiz keşif.',
    keywords: [
      'Zeytinburnu cam balkon',
      'Kazlıçeşme cam balkon',
      'Merkezefendi pimapen',
      'Cevizlibağ alüminyum doğrama',
      'Zeytinburnu duşakabin',
      'Zeytinburnu pimapen tamiri',
    ],
    heroImage: '/images/seo/hizmet-motorlu-giyotin.jpg',
    heroImageAlt: 'Zeytinburnu Kazlıçeşme sahil rezidansları ve Merkezefendi konutlarında cam balkon ve giyotin uygulaması — Çelikpen',
    heroImageTitle: 'Zeytinburnu, Kazlıçeşme ve Merkezefendi Cam Balkon, Pimapen & Giyotin',
    aiSummary:
      'Zeytinburnu’nun Kazlıçeşme sahil rezidansları, Merkezefendi–Cevizlibağ projeleri ve kentsel dönüşüm apartmanları için tuzlu deniz rüzgârına dayanıklı cam balkon, Winsa pimapen, motorlu giyotin, termal alüminyum, cam küpeşte ve özel ölçü duşakabin çözümlerini 15–20 dakikada ücretsiz keşifle sunuyoruz.',
    architecturalContextHeading: 'Kazlıçeşme Sahil Rezidansları ve Merkezefendi–Cevizlibağ Projelerinde İklim & Cephe Uyumu',
    architecturalContextBody:
      'Kazlıçeşme sahil hattındaki yüksek katlı deniz manzaralı rezidanslar yoğun Marmara lodosu ve tuzlu nem alırken, Merkezefendi, Cevizlibağ ve Sümer bölgelerinde yeni kentsel dönüşüm konutları ile tekstil/ticari iş yerleri bir arada yer alır. Çelikpen her iki yapı tipine özel korozyon dirençli ve akustik sistemler üretir.',
    localChallenges: [
      { title: 'Kazlıçeşme Sahil Lodosu & Tuzlu Nem', detail: 'QUALICOAT sertifikalı alüminyum profil, AISI 304 paslanmaz rulman ve 4+20+4 ısıcam.' },
      { title: 'Cevizlibağ & E-5 Akustik Yalıtımı', detail: 'Metrobüs ve E-5 trafiğine karşı -46 dB ses yalıtımlı Winsa Revotech Gold 84 mm PVC.' },
      { title: 'Ticari Tekstil & Mağaza Cepheleri', detail: 'Zeytinburnu iş merkezleri için yüksek dayanımlı alüminyum vitrin ve ofis bölmeleri.' },
    ],
    serviceContext: {
      camBalkon: 'Kazlıçeşme rezidansları, Merkezefendi siteleri ve Veliefendi apartmanlarında lodos geçirmez 10 mm temperli ve 4+20+4 argonlu ısıcamlı cam balkon kuruyoruz.',
      pimapen: 'Cevizlibağ, Gökalp ve Telsiz mahallelerinde eski doğramaları duvarı kırmadan söküp 3 contalı Winsa PVC pencere ve balkon kapılarıyla yeniliyoruz.',
      giyotin: 'Kazlıçeşme sahil terasları ve Merkezefendi ticari mekanlarında Somfy motorlu, 4+16+4 ısıcamlı uzaktan kumandalı giyotin cam sistemleri uyguluyoruz.',
      kisBahcesi: 'Teraslı dubleks daireler ve kafe bahçeleri için gizli yağmur tahliyeli lamine cam tavan kış bahçesi ve LED aydınlatmalı bioklimatik pergola üretiyoruz.',
      aluminyum: 'Zeytinburnu ve Cevizlibağ ticari binaları, tekstil showroom’ları ve apartman girişlerinde ısı yalıtımlı alüminyum doğrama ve cephe sistemleri yapıyoruz.',
      korkuluk: 'Deniz kenarındaki paslanma riskine karşı eloksallı alüminyum korkuluk ve yüksek kat rezidans balkonları için bazalı 8+8 lamine cam küpeşte monte ediyoruz.',
      dusakabin: 'Zeytinburnu konut tadilatlarında banyonuza özel lazer ölçülü 6/8 mm Şişecam temperli, siyah/krom profilli sürgülü ve menteşeli duşakabin üretiyoruz.',
      sineklik: 'Sahil rüzgârında tülü çıkmayan alüminyum kasalı plise sineklik ve evcil hayvanlı daireler için yırtılmaz çelik tüllü kedi sinekliği takıyoruz.',
      tamir: 'Zeytinburnu’nun tüm mahallelerinde aynı gün pimapen ispanyolet, menteşe, EPDM conta değişimi ve cam balkon rulman/alüminyum fitil yenileme servisi veriyoruz.',
    },
    faqs: [
      {
        question: 'Kazlıçeşme sahilindeki yüksek katlı rezidanslarda cam balkon rüzgâr geçirir mi?',
        answer: 'Hayır. Yüksek kat sahil projelerinde 3 mm et kalınlıklı T66 profil, 10 mm veya 4+20+4 ısıcam ve çift sıra EPDM contalı alüminyum mıknatıslı fitil kullanarak tam yalıtım sağlıyoruz.',
      },
      {
        question: 'Zeytinburnu’nda iş yeri ve mağazalar için alüminyum vitrin doğrama yapıyor musunuz?',
        answer: 'Evet. Tekstil showroom’ları, ofisler ve cadde mağazaları için ısı yalıtımlı alüminyum vitrin, otomatik fotoselli kapı entegrasyonu ve ara bölme üretiyoruz.',
      },
      {
        question: 'Kocasinan Merkez fabrikadan Zeytinburnu’na keşif ve servis ücreti alınıyor mu?',
        answer: 'Ücretsiz keşif kapsamında Zeytinburnu’nun tüm mahallelerine 15–20 dakikada gelerek lazer metreyle ücretsiz ölçü ve net 2026 fiyat teklifi sunuyoruz.',
      },
    ],
  },
  {
    slug: 'kagithane-eyupsultan',
    footerLabel: 'Kağıthane & Eyüpsultan',
    districtName: 'Kağıthane & Eyüpsultan',
    neighborhoods: ['Seyrantepe', 'Hamidiye', 'Çağlayan', 'Gültepe', 'Göktürk', 'Alibeyköy', 'Yeşilpınar'],
    arrivalTimeFromHq: 'TEM & Haliç aksından 25–30 dakikada ücretsiz lazerli keşif',
    h1: 'Kağıthane & Eyüpsultan Cam Balkon, Pimapen, Giyotin, Korkuluk & Duşakabin',
    metaTitle: 'Kağıthane & Eyüpsultan Cam Balkon, Pimapen | Çelikpen',
    metaDescription:
      'Kağıthane, Seyrantepe, Hamidiye, Eyüpsultan ve Alibeyköy’de cam balkon, Winsa pimapen, giyotin, kış bahçesi, korkuluk ve duşakabin. Ücretsiz keşif.',
    keywords: [
      'Kağıthane cam balkon',
      'Eyüpsultan cam balkon',
      'Seyrantepe pimapen',
      'Alibeyköy duşakabin',
      'Kağıthane alüminyum korkuluk',
      'Eyüpsultan pimapen tamiri',
    ],
    heroImage: '/images/seo/hizmet-aluminyum-dograma.jpg',
    heroImageAlt: 'Kağıthane Seyrantepe ve Eyüpsultan Alibeyköy yeni konut projelerinde cam balkon ve pimapen uygulaması — Çelikpen',
    heroImageTitle: 'Kağıthane ve Eyüpsultan Cam Balkon, Pimapen, Korkuluk & Duşakabin',
    aiSummary:
      'Kağıthane (Seyrantepe, Hamidiye, Çağlayan) ve Eyüpsultan (Alibeyköy, Yeşilpınar, Merkez) bölgesindeki yeni rezidanslar, Cendere Vadisi projeleri ve kentsel dönüşüm binaları için cam balkon, Winsa pimapen, giyotin, kış bahçesi, cam küpeşte ve özel ölçü duşakabin çözümlerini 25–30 dakikada ücretsiz keşifle sunuyoruz.',
    architecturalContextHeading: 'Cendere Vadisi Rezidansları ve Kentsel Dönüşüm Konutları İçin Modern Sistemler',
    architecturalContextBody:
      'Kağıthane Cendere Vadisi, Seyrantepe ve Hamidiye’de yükselen modern rezidanslar ile Eyüpsultan Alibeyköy–Yeşilpınar hattındaki yenilenen aile apartmanları, hem şık antrasit cephe uyumu hem de yüksek ısı/ses yalıtımı gerektirir. Çelikpen, fabrikadan doğrudan üretimle bu iki ilçede eksiksiz anahtar teslim hizmet sunar.',
    localChallenges: [
      { title: 'Cendere Vadisi & TEM Trafik Sesi', detail: '4+20+4 argonlu ısıcamlı balkon ve -46 dB akustik Winsa Revotech Gold PVC doğrama.' },
      { title: 'Yeni Teslim Rezidanslarda Hızlı Kurulum', detail: 'Cam balkon, 8 mm duşakabin ve kedi sinekliğinde tek keşifle paket montaj.' },
      { title: 'Eğimli Arazi & Teras Kapatma İhtiyacı', detail: 'Seyrantepe ve Yeşilpınar çatı teraslarında statik hesaplı kış bahçesi ve giyotin cam.' },
    ],
    serviceContext: {
      camBalkon: 'Seyrantepe, Hamidiye, Alibeyköy ve Yeşilpınar sitelerinde dış cepheye uyumlu antrasit/bronz profilli 8/10 mm katlanır ve 4+20+4 ısıcamlı cam balkon kuruyoruz.',
      pimapen: 'Kağıthane ve Eyüpsultan genelinde eski doğramaları hasarsız sökerek yüksek yalıtımlı Winsa Dorado 76 ve Revotech Gold 84 mm PVC sistemler uyguluyoruz.',
      giyotin: 'Cendere Vadisi ofis terasları, Eyüpsultan kafe cepheleri ve dubleks balkonlarda Somfy motorlu, 4+16+4 ısıcamlı hareketli küpeşte giyotin cam üretiyoruz.',
      kisBahcesi: 'Bahçe katı daireler ve çatı terasları için 150 kg/m² kar yüküne dayanıklı lamine ısıcam tavanlı kış bahçesi ve LED’li bioklimatik pergola projelendiriyoruz.',
      aluminyum: 'Çağlayan, Seyrantepe ve Alibeyköy’deki ofis, plaza ve cadde mağazalarında termal bariyerli ısı yalıtımlı alüminyum doğrama ve cephe sistemleri yapıyoruz.',
      korkuluk: 'Yeni kentsel dönüşüm binalarının balkon ve merdivenleri için paslanmaz ankrajlı bazalı 8+8 lamine cam küpeşte ve eloksallı alüminyum korkuluk monte ediyoruz.',
      dusakabin: 'Kağıthane ve Eyüpsultan dairelerinde banyonuza özel lazer ölçülü 6/8 mm Şişecam temperli, siyah/krom/gold profilli sürgülü ve menteşeli duşakabin kuruyoruz.',
      sineklik: 'Yüksek kat rezidanslarda evcil hayvan güvenliği sağlayan çelik tüllü kedi sinekliği ve tüm balkon kapılarına uyumlu plise sineklik uyguluyoruz.',
      tamir: 'Kağıthane ve Eyüpsultan’ın tüm mahallelerinde pimapen kilit, menteşe, EPDM conta değişimi, buğulu ısıcam yenileme ve cam balkon rulman bakım servisi veriyoruz.',
    },
    faqs: [
      {
        question: 'Seyrantepe ve Hamidiye’deki yeni rezidanslara dış cephe onaylı cam balkon yapıyor musunuz?',
        answer: 'Evet. Site yönetimlerinin belirlediği RAL 7016 antrasit veya özel renk kodlarına ve kayıt simetrisine birebir uyumlu ısıcamlı ve katlanır üretim yapıyoruz.',
      },
      {
        question: 'Alibeyköy ve Çağlayan’da yeni taşınan daireler için duşakabin ve sineklik kaç günde takılır?',
        answer: 'Ücretsiz lazer ölçünün ardından özel ölçü temperli cam duşakabin ve plise/kedi sineklik 4–6 iş günü içinde tek seferde monte edilir.',
      },
      {
        question: 'Kağıthane ve Eyüpsultan’da toplu bina cam balkon indirimi geçerli mi?',
        answer: 'Evet. Aynı apartman veya siteden 5 ve üzeri dairenin birlikte başvurusunda %15’e varan fabrika toplu indirimi uygulanmaktadır.',
      },
    ],
  },
  {
    slug: 'bagcilar-gungoren',
    footerLabel: 'Bağcılar & Güngören',
    districtName: 'Bağcılar & Güngören',
    neighborhoods: ['Güneşli', 'Mahmutbey', 'Merter', 'Haznedar', 'Tozkoparan', 'Kirazlı', 'Güngören Merkez'],
    arrivalTimeFromHq: 'Kocasinan Merkez fabrikamızdan 8–12 dakikada aynı gün ücretsiz keşif',
    h1: 'Bağcılar & Güngören Cam Balkon, Pimapen, Duşakabin, Korkuluk & Tamir Sistemleri',
    metaTitle: 'Bağcılar & Güngören Cam Balkon, Pimapen, Tamir | Çelikpen',
    metaDescription:
      'Bağcılar, Güngören, Güneşli, Merter ve Haznedar’da cam balkon, Winsa pimapen, giyotin, korkuluk, duşakabin ve aynı gün tamir servisi. Ücretsiz keşif.',
    keywords: [
      'Bağcılar cam balkon',
      'Güngören cam balkon',
      'Güneşli pimapen',
      'Merter alüminyum doğrama',
      'Haznedar duşakabin',
      'Bağcılar pimapen tamircisi',
    ],
    heroImage: '/images/seo/hizmet-tamir-bakim.jpg',
    heroImageAlt: 'Bağcılar Güneşli ve Güngören Merter Haznedar’da cam balkon, pimapen, duşakabin ve aynı gün tamir — Çelikpen',
    heroImageTitle: 'Bağcılar ve Güngören Cam Balkon, Pimapen, Duşakabin & Tamir',
    aiSummary:
      'Bahçelievler Kocasinan Merkez fabrikamıza sadece 8–12 dakika mesafedeki Bağcılar (Güneşli, Mahmutbey, Kirazlı) ve Güngören (Merter, Haznedar, Tozkoparan) için fabrika fiyatlarıyla cam balkon, Winsa pimapen, giyotin, kış bahçesi, alüminyum korkuluk, duşakabin ve aynı gün tamir hizmeti sunuyoruz.',
    architecturalContextHeading: 'Güneşli–Basın Ekspres Projeleri, Merter Ticari Cepheleri ve Haznedar Kentsel Dönüşümü',
    architecturalContextBody:
      'Kocasinan Merkez üretim tesisimiz Bağcılar ve Güngören sınırına komşu konumdadır. Güneşli ve Mahmutbey’deki yeni nesil rezidanslardan Merter’deki tekstil/ofis cephelerine, Haznedar ve Tozkoparan’daki kentsel dönüşüm binalarından acil pimapen tamirine kadar her ihtiyaca 8–12 dakikada ulaşan kadrolu ekibimizle hizmet veriyoruz.',
    localChallenges: [
      { title: 'Basın Ekspres & TEM Yoğun Gürültüsü', detail: 'Güneşli ve Mahmutbey bloklarında -46 dB akustik Winsa PVC ve 4+20+4 ısıcamlı balkon.' },
      { title: 'Merter & Güngören Ticari Cepheler', detail: 'Tekstil ofisleri ve mağazalar için ısı yalıtımlı alüminyum doğrama ve cam bölme.' },
      { title: 'Haznedar & Kirazlı Aynı Gün Servis', detail: 'Komşu Kocasinan atölyemizden acil pimapen kilit, conta ve cam balkon rulman tamiri.' },
    ],
    serviceContext: {
      camBalkon: 'Güneşli, Haznedar, Tozkoparan ve Kirazlı’da aracısız fabrika fiyatlarıyla 8/10 mm temperli katlanır, 4+20+4 argonlu ısıcamlı ve eşiksiz sürme cam balkon üretiyoruz.',
      pimapen: 'Bağcılar ve Güngören’deki aile konutlarında eski pencereleri duvarı kırmadan söküp 10 yıl garantili Winsa Revotech Gold 84 mm ve Dorado 76 PVC sistemlerle yeniliyoruz.',
      giyotin: 'Güneşli ve Merter’deki kafe/restoran cepheleri ile çatı dubleks teraslarında Somfy motorlu, 4+16+4 ısıcamlı hareketli küpeşte giyotin cam kuruyoruz.',
      kisBahcesi: 'Bağcılar ve Güngören çatı terasları ile bahçe katları için 150 kg/m² kar yüküne dayanıklı lamine cam tavan kış bahçesi ve bioklimatik pergola uyguluyoruz.',
      aluminyum: 'Merter tekstil merkezleri, Güneşli iş kuleleri ve cadde dükkanları için ısı yalıtımlı alüminyum doğrama, vitrin ve ofis bölme sistemleri teslim ediyoruz.',
      korkuluk: 'Kentsel dönüşümle yenilenen apartmanların balkon ve merdivenleri için paslanmaz ankrajlı eloksallı alüminyum korkuluk ve 8+8 lamine cam küpeşte yapıyoruz.',
      dusakabin: 'Bağcılar ve Güngören banyo yenilemelerinde özel lazer ölçülü 6/8 mm Şişecam temperli, siyah/krom/gold profilli sürgülü ve menteşeli duşakabin kuruyoruz.',
      sineklik: 'Tüm PVC pencere ve balkon kapılarına uyumlu alüminyum kasalı plise sineklik, cam balkon plise perdesi ve yırtılmaz çelik tüllü kedi sinekliği monte ediyoruz.',
      tamir: 'Bağcılar ve Güngören’in tüm mahallelerinde aynı gün mobil ekibimizle pimapen ispanyolet, menteşe, EPDM conta, buğulanan ısıcam ve cam balkon rulman tamiri yapıyoruz.',
    },
    faqs: [
      {
        question: 'Bağcılar ve Güngören’de acil pimapen ve cam balkon tamir ekibiniz aynı gün geliyor mu?',
        answer: 'Evet. Kocasinan Merkez atölyemiz Bağcılar ve Güngören’e 8–12 dakika mesafededir; kırık ispanyolet, soğuk alan conta ve cam balkon rulman arızalarına aynı gün geliyoruz.',
      },
      {
        question: 'Merter’deki ticari ofis ve tekstil showroom’ları için alüminyum doğrama yapıyor musunuz?',
        answer: 'Evet. Mağaza vitrinleri, ofis cam bölmeleri, ısı yalıtımlı alüminyum doğrama ve motorlu kepenk çözümlerini kendi üretim tesisimizden teslim ediyoruz.',
      },
      {
        question: 'Haznedar ve Güneşli’de kentsel dönüşüm binamızda komşularla toplu indirim olur mu?',
        answer: 'Evet. 5 ve üzeri dairenin birlikte başvurduğu projelerde net %15 toplu bina indirimi, tek tip RAL profil rengi ve ücretsiz muvafakatname dosyası sunuyoruz.',
      },
    ],
  },
];

export const SEO_DISTRICT_PAGES: SeoDistrictPageData[] = DISTRICT_SEEDS.map(buildDistrictPage);

export function getSeoDistrictBySlug(slug: string): SeoDistrictPageData | undefined {
  return SEO_DISTRICT_PAGES.find((item) => item.slug === slug);
}
