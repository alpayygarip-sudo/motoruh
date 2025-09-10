export const brands = [
    { name: "Honda", logo: "images/logo1.png", logoPlaceholder: "logo1" },
    { name: "Yamaha", logo: "images/logo2.png", logoPlaceholder: "logo2" },
    { name: "Kawasaki", logo: "images/logo3.png", logoPlaceholder: "logo3" },
    { name: "Ducati", logo: "images/logo4.png", logoPlaceholder: "logo4" },
    { name: "BMW", logo: "images/logo5.png", logoPlaceholder: "logo5" },
    { name: "Suzuki", logo: "images/logo6.png", logoPlaceholder: "logo6" },
    { name: "KTM", logo: "images/logo7.png", logoPlaceholder: "logo7" },
    { name: "CFMOTO", logo: "images/logo8.png", logoPlaceholder: "logo8" },
    { name: "Aprilia", logo: "images/logo14.png", logoPlaceholder: "logo14" },
    { name: "Triumph", logo: "images/logo15.png", logoPlaceholder: "logo15" },
    { name: "Mondial", logo: "images/logo16.png", logoPlaceholder: "logo16" },
    { name: "Bajaj", logo: "images/logo17.png", logoPlaceholder: "logo17" },
    { name: "Harley-Davidson", logo: "images/logo18.png", logoPlaceholder: "logo18" },
    { name: "Royal Enfield", logo: "images/logo19.png", logoPlaceholder: "logo19" },
    { name: "Husqvarna", logo: "images/logo20.png", logoPlaceholder: "logo20" },
    { name: "Vespa", logo: "images/logo21.png", logoPlaceholder: "logo21" },
];

export const categoryData = {
    "Racing": { image: "images/logo9.png", placeholder: "logo9", backgroundImage: "images/categories/racing_bg.jpg" },
    "Naked": { image: "images/logo10.png", placeholder: "logo10", backgroundImage: "images/categories/naked_bg.jpg" },
    "Enduro": { image: "images/logo11.png", placeholder: "logo11", backgroundImage: "images/categories/enduro_bg.jpg" },
    "Cruiser": { image: "images/logo12.png", placeholder: "logo12", backgroundImage: "images/categories/cruiser_bg.jpg" },
    "Scooter": { image: "images/logo13.png", placeholder: "logo13", backgroundImage: "images/categories/scooter_bg.jpg" },
};

export const specExplanations = {
    'Motor Hacmi': { short: 'Motorun silindirlerinin toplam hacmini ifade eder, performansı etkiler.', detailLink: 'tech-details.html#motor-hacmi' },
    'Beygir Gücü': { short: 'Motorun ürettiği maksimum gücü ifade eder. Ne kadar yüksekse, motosiklet o kadar hızlı hızlanır.', detailLink: 'tech-details.html#beygir-gucu' },
    'Tork': { short: 'Motorun tekerleklere uyguladığı dönme kuvvetidir. Özellikle kalkış ve düşük devirlerdeki çekiş gücünü belirler.', detailLink: 'tech-details.html#tork' },
    'Sele Yüksekliği': { short: 'Sele ile yer arasındaki dikey mesafedir. Sürücünün motosiklete rahatça yetişip yetişemeyeceğini belirler.', detailLink: 'tech-details.html#sele-yuksekligi' },
    'Ağırlık': { short: 'Motosikletin boş ağırlığıdır (yakıtsız, sürücüsüz). Ağırlık, manevra kabiliyeti ve performansı etkiler.', detailLink: 'tech-details.html#agirlik' },
    'Kaydırmalı Debriyaj': { short: 'Sert vites küçültmelerde arka tekerleğin kilitlenmesini veya zıplamasını önleyerek güvenliği ve performansı artırır.', detailLink: 'tech-details.html#kaydirmali-debriyaj' },
    'ABS Durumu': { short: 'Kilitlenmeyi Önleyici Fren Sistemi. Fren yaparken tekerleklerin kilitlenmesini engelleyerek kontrolü artırır.', detailLink: 'tech-details.html#abs-durumu' },
    'Yakıt Tipi': { short: 'Motosikletin kullandığı yakıt türüdür (Benzin, Elektrik vb.).', detailLink: 'tech-details.html#yakit-tipi' },
    'Maksimum Hız': { short: 'Motosikletin ulaşabileceği en yüksek hızdır.', detailLink: 'tech-details.html#maksimum-hiz' },
    'Yakıt Tüketimi': { short: 'Motosikletin belirli bir mesafede tükettiği yakıt miktarıdır (genellikle L/100km). Düşük değerler daha ekonomiktir.', detailLink: 'tech-details.html#yakit-tuketimi' }
};

const brandModels = {
    Honda: [
        {
            name: "Honda PCX 125",
            category: "Scooter",
            specs: { 'Motor Hacmi': '125 cc', 'Beygir Gücü': '12.5 HP', 'Tork': '11.8 Nm', 'Sele Yüksekliği': '764 mm', 'Ağırlık': '130 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 650,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (0.8L)', cost: 280, searchLink: "https://www.hepsiburada.com/ara?q=honda+pcx+125+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve rodaj kontrolleri', hours: 0.5 }] }
                    },
                    "Periyodik Bakım": {
                        "6000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (0.8L)', cost: 280, searchLink: "https://www.hepsiburada.com/ara?q=honda+pcx+125+motor+yağı" }, { name: 'Buji', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=honda+pcx+125+buji" }], labor: [{ task: 'Yağ ve buji değişimi', hours: 0.8 }] },
                        "12000": { name: "Kapsamlı Bakım", parts: [{ name: 'Motor Yağı (0.8L)', cost: 280, searchLink: "https://www.hepsiburada.com/ara?q=honda+pcx+125+motor+yağı" }, { name: 'Hava Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+pcx+125+hava+filtresi" }], labor: [{ task: 'Yağ ve hava filtresi değişimi', hours: 1.0 }] }
                    },
                    "Ağır Bakım": {
                        "24000": { name: "CVT Bakımı", parts: [{ name: 'Motor Yağı (0.8L)', cost: 280, searchLink: "https://www.hepsiburada.com/ara?q=honda+pcx+125+motor+yağı" }, { name: 'Buji', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=honda+pcx+125+buji" }, { name: 'Varyatör Kayışı', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=honda+pcx+125+varyatör+kayışı" }, { name: 'Baga Seti', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=honda+pcx+125+baga+seti" }], labor: [{ task: 'Tüm standart bakımlar ve CVT aktarma organları değişimi', hours: 2.5 }] }
                    }
                }
            }
        },
        {
            name: "Honda Activa 125",
            category: "Scooter",
            specs: { 'Motor Hacmi': '124 cc', 'Beygir Gücü': '8.3 HP', 'Tork': '10.3 Nm', 'Sele Yüksekliği': '712 mm', 'Ağırlık': '111 kg', 'ABS Durumu': 'Yok (CBS)' },
            maintenance: {
                baseLaborCostPerHour: 550,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (0.8L)', cost: 250, searchLink: "https://www.hepsiburada.com/ara?q=honda+activa+125+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve kontroller', hours: 0.4 }] }
                    },
                    "Periyodik Bakım": {
                        "4000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (0.8L)', cost: 250, searchLink: "https://www.hepsiburada.com/ara?q=honda+activa+125+motor+yağı" }], labor: [{ task: 'Yağ değişimi', hours: 0.4 }] },
                        "8000": { name: "Orta Bakım", parts: [{ name: 'Motor Yağı (0.8L)', cost: 250, searchLink: "https://www.hepsiburada.com/ara?q=honda+activa+125+motor+yağı" }, { name: 'Buji', cost: 200, searchLink: "https://www.hepsiburada.com/ara?q=honda+activa+125+buji" }], labor: [{ task: 'Yağ ve buji değişimi', hours: 0.6 }] },
                        "12000": { name: "Kapsamlı Bakım", parts: [{ name: 'Motor Yağı (0.8L)', cost: 250, searchLink: "https://www.hepsiburada.com/ara?q=honda+activa+125+motor+yağı" }, { name: 'Hava Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=honda+activa+125+hava+filtresi" }], labor: [{ task: 'Yağ ve hava filtresi değişimi', hours: 0.8 }] }
                    }
                }
            }
        },
        {
            name: "Honda Dio",
            category: "Scooter",
            specs: { 'Motor Hacmi': '109 cc', 'Beygir Gücü': '8.7 HP', 'Tork': '9 Nm', 'Sele Yüksekliği': '765 mm', 'Ağırlık': '105 kg', 'ABS Durumu': 'Yok (CBS)' },
            maintenance: {
                baseLaborCostPerHour: 500,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (0.7L)', cost: 220, searchLink: "https://www.hepsiburada.com/ara?q=honda+dio+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve kontroller', hours: 0.4 }] }
                    },
                    "Periyodik Bakım": {
                        "3000": { name: "Yağ Değişimi", parts: [{ name: 'Motor Yağı (0.7L)', cost: 220, searchLink: "https://www.hepsiburada.com/ara?q=honda+dio+motor+yağı" }], labor: [{ task: 'Yağ değişimi', hours: 0.3 }] },
                        "6000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (0.7L)', cost: 220, searchLink: "https://www.hepsiburada.com/ara?q=honda+dio+motor+yağı" }, { name: 'Buji', cost: 180, searchLink: "https://www.hepsiburada.com/ara?q=honda+dio+buji" }], labor: [{ task: 'Yağ ve buji değişimi', hours: 0.5 }] }
                    },
                    "Ağır Bakım": {
                        "12000": { name: "CVT Bakımı", parts: [{ name: 'Motor Yağı (0.7L)', cost: 220, searchLink: "https://www.hepsiburada.com/ara?q=honda+dio+motor+yağı" }, { name: 'Hava Filtresi', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=honda+dio+hava+filtresi" }, { name: 'Varyatör Kayışı', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=honda+dio+varyatör+kayışı" }], labor: [{ task: 'Yağ, filtre ve kayış değişimi', hours: 2.0 }] }
                    }
                }
            }
        },
        {
            name: "Honda Forza 250",
            category: "Scooter",
            specs: { 'Motor Hacmi': '249 cc', 'Beygir Gücü': '23.1 HP', 'Tork': '24 Nm', 'Sele Yüksekliği': '780 mm', 'Ağırlık': '182 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 750,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.3L)', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+forza+250+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve rodaj kontrolleri', hours: 0.6 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.3L)', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+forza+250+motor+yağı" }, { name: 'Buji', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=honda+forza+250+buji" }], labor: [{ task: 'Yağ, buji değişimi, genel kontroller', hours: 1.2 }] }
                    },
                    "Ağır Bakım": {
                        "24000": { name: "CVT Bakımı", parts: [{ name: 'Motor Yağı (1.3L)', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+forza+250+motor+yağı" }, { name: 'Hava Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=honda+forza+250+hava+filtresi" }, { name: 'Varyatör Kayışı', cost: 1400, searchLink: "https://www.hepsiburada.com/ara?q=honda+forza+250+varyatör+kayışı" }, { name: 'Baga Seti', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=honda+forza+250+baga+seti" }], labor: [{ task: 'Tüm standart bakımlar ve CVT aktarma organları değişimi', hours: 3.0 }] }
                    }
                }
            }
        },
        {
            name: "Honda CB250R",
            category: "Naked",
            specs: { 'Motor Hacmi': '249 cc', 'Beygir Gücü': '27.6 HP', 'Tork': '23.1 Nm', 'Sele Yüksekliği': '800 mm', 'Ağırlık': '144 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 700,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.5L)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb250r+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve kontroller', hours: 0.6 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.5L)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb250r+motor+yağı" }, { name: 'Yağ Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb250r+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.0 }] }
                    },
                    "Ağır Bakım": {
                        "24000": { name: "Subap Kontrolü", parts: [{ name: 'Motor Yağı (1.5L)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb250r+motor+yağı" }, { name: 'Yağ Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb250r+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb250r+hava+filtresi" }, { name: 'Buji', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb250r+buji" }], labor: [{ task: 'Tüm bakımlar ve subap ayarı kontrolü', hours: 2.5 }] }
                    }
                }
            }
        },
        {
            name: "Honda CB650R",
            category: "Naked",
            specs: { 'Motor Hacmi': '649 cc', 'Beygir Gücü': '95 HP', 'Tork': '63 Nm', 'Sele Yüksekliği': '810 mm', 'Ağırlık': '202 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 850,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.7L)', cost: 810, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb650r+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb650r+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi, kontroller', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (2.7L)', cost: 810, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb650r+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb650r+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb650r+hava+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi, hava filtresi değişimi', hours: 1.5 }] }
                    },
                    "Ağır Bakım": {
                        "24000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (2.7L)', cost: 810, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb650r+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb650r+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb650r+hava+filtresi" }, { name: 'Bujiler (4 adet)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=honda+cb650r+buji" }, { name: 'Fren Hidroliği', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=dot4+fren+hidroliği" }], labor: [{ task: 'Tüm filtreler, bujiler ve sıvıların değişimi, subap ayarı kontrolü', hours: 3.5 }] }
                    }
                }
            }
        },
        {
            name: "Honda NC750X",
            category: "Enduro",
            specs: { 'Motor Hacmi': '745 cc', 'Beygir Gücü': '58.6 HP', 'Tork': '69 Nm', 'Sele Yüksekliği': '800 mm', 'Ağırlık': '224 kg (DCT)', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 850,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=honda+nc750x+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+nc750x+yağ+filtresi" }, { name: 'DCT Filtresi', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=honda+nc750x+dct+filtresi" }], labor: [{ task: 'Yağ ve DCT filtresi değişimi', hours: 1.2 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=honda+nc750x+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+nc750x+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.0 }] }
                    },
                    "Ağır Bakım": {
                        "24000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=honda+nc750x+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+nc750x+yağ+filtresi" }, { name: 'DCT Filtresi', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=honda+nc750x+dct+filtresi" }, { name: 'Hava Filtresi', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=honda+nc750x+hava+filtresi" }, { name: 'Bujiler (2 adet)', cost: 900, searchLink: "https://www.hepsiburada.com/ara?q=honda+nc750x+buji" }], labor: [{ task: 'Tüm filtreler, bujiler ve sıvıların değişimi', hours: 3.0 }] }
                    }
                }
            }
        },
        {
            name: "Honda CBR650R",
            category: "Racing",
            specs: { 'Motor Hacmi': '649 cc', 'Beygir Gücü': '95 HP', 'Tork': '63 Nm', 'Sele Yüksekliği': '810 mm', 'Ağırlık': '208 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 850,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.7L)', cost: 810, searchLink: "https://www.hepsiburada.com/ara?q=honda+cbr650r+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+cbr650r+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi, kontroller', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (2.7L)', cost: 810, searchLink: "https://www.hepsiburada.com/ara?q=honda+cbr650r+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+cbr650r+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=honda+cbr650r+hava+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi, hava filtresi değişimi', hours: 1.5 }] }
                    },
                    "Ağır Bakım": {
                        "24000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (2.7L)', cost: 810, searchLink: "https://www.hepsiburada.com/ara?q=honda+cbr650r+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=honda+cbr650r+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=honda+cbr650r+hava+filtresi" }, { name: 'Bujiler (4 adet)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=honda+cbr650r+buji" }, { name: 'Fren Hidroliği', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=dot4+fren+hidroliği" }], labor: [{ task: 'Tüm filtreler, bujiler ve sıvıların değişimi, subap ayarı kontrolü', hours: 3.5 }] }
                    }
                }
            }
        },
        {
            name: "Honda CRF1100L Africa Twin",
            category: "Enduro",
            specs: { 'Motor Hacmi': '1084 cc', 'Beygir Gücü': '102 HP', 'Tork': '105 Nm', 'Sele Yüksekliği': '850 mm', 'Ağırlık': '226 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 950,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (4.2L)', cost: 1600, searchLink: "https://www.hepsiburada.com/ara?q=africa+twin+1100+motor+yağı" }, { name: 'Yağ Filtresi', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=africa+twin+1100+yağ+filtresi" }, { name: 'DCT Filtresi (varsa)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=africa+twin+dct+filtresi" }], labor: [{ task: 'Yağ ve filtre(ler) değişimi, genel kontroller', hours: 1.5 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (4.2L)', cost: 1600, searchLink: "https://www.hepsiburada.com/ara?q=africa+twin+1100+motor+yağı" }, { name: 'Yağ Filtresi', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=africa+twin+1100+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.2 }] }
                    },
                    "Ağır Bakım": {
                        "24000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (4.2L)', cost: 1600, searchLink: "https://www.hepsiburada.com/ara?q=africa+twin+1100+motor+yağı" }, { name: 'Yağ Filtresi', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=africa+twin+1100+yağ+filtresi" }, { name: 'DCT Filtresi (varsa)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=africa+twin+dct+filtresi" }, { name: 'Hava Filtreleri (2 adet)', cost: 1400, searchLink: "https://www.hepsiburada.com/ara?q=africa+twin+1100+hava+filtresi" }, { name: 'Bujiler (4 adet)', cost: 1600, searchLink: "https://www.hepsiburada.com/ara?q=africa+twin+1100+buji" }], labor: [{ task: 'Tüm filtreler, bujiler ve subap ayarı kontrolü', hours: 4.5 }] }
                    }
                }
            }
        },
        {
            name: "Honda Rebel 500 (CMX500)",
            category: "Cruiser",
            specs: { 'Motor Hacmi': '471 cc', 'Beygir Gücü': '47.6 HP', 'Tork': '43.3 Nm', 'Sele Yüksekliği': '690 mm', 'Ağırlık': '191 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 750,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.5L)', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=honda+rebel+500+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=honda+rebel+500+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 0.8 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (2.5L)', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=honda+rebel+500+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=honda+rebel+500+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.0 }] }
                    },
                    "Ağır Bakım": {
                        "24000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (2.5L)', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=honda+rebel+500+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=honda+rebel+500+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=honda+rebel+500+hava+filtresi" }, { name: 'Bujiler (2 adet)', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=honda+rebel+500+buji" }], labor: [{ task: 'Tüm filtreler ve bujiler değişimi, subap kontrolü', hours: 3.0 }] }
                    }
                }
            }
        },
        {
            name: "Honda Transalp XL750",
            category: "Enduro",
            specs: { 'Motor Hacmi': '755 cc', 'Beygir Gücü': '92 HP', 'Tork': '75 Nm', 'Sele Yüksekliği': '850 mm', 'Ağırlık': '208 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 850,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (3.9L)', cost: 1400, searchLink: "https://www.hepsiburada.com/ara?q=honda+transalp+750+motor+yağı" }, { name: 'Yağ Filtresi', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=honda+transalp+750+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (3.9L)', cost: 1400, searchLink: "https://www.hepsiburada.com/ara?q=honda+transalp+750+motor+yağı" }, { name: 'Yağ Filtresi', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=honda+transalp+750+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=honda+transalp+750+hava+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.8 }] }
                    }
                }
            }
        }
    ], Yamaha: [
        {
            name: "Yamaha MT-25",
            category: "Naked",
            specs: { 'Motor Hacmi': '249 cc', 'Beygir Gücü': '36 HP', 'Tork': '23.6 Nm', 'Sele Yüksekliği': '780 mm', 'Ağırlık': '167 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 750,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.8L)', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt25+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve kontroller', hours: 0.7 }] }
                    },
                    "Periyodik Bakım": {
                        "5000": { name: "Yağ/Filtre Değişimi", parts: [{ name: 'Motor Yağı (1.8L)', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt25+motor+yağı" }, { name: 'Yağ Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt25+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 0.9 }] },
                        "10000": { name: "Kapsamlı Bakım", parts: [{ name: 'Motor Yağı (1.8L)', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt25+motor+yağı" }, { name: 'Yağ Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt25+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt25+hava+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.2 }] }
                    },
                    "Ağır Bakım": {
                        "20000": { name: "Subap Kontrolü ve Sıvılar", parts: [{ name: 'Motor Yağı (1.8L)', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt25+motor+yağı" }, { name: 'Yağ Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt25+yağ+filtresi" }, { name: 'Bujiler (2 adet)', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt25+buji" }, { name: 'Soğutma Sıvısı', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=motosiklet+soğutma+sıvısı" }], labor: [{ task: 'Yağ, filtre, buji ve sıvıların değişimi, subap ayarı', hours: 3.5 }] }
                    }
                }
            }
        },
        {
            name: "Yamaha MT-07",
            category: "Naked",
            specs: { 'Motor Hacmi': '689 cc', 'Beygir Gücü': '73.4 HP', 'Tork': '67 Nm', 'Sele Yüksekliği': '805 mm', 'Ağırlık': '184 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 850,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.6L)', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi, genel kontroller', hours: 0.8 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (2.6L)', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+hava+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi, hava filtresi kontrol/değişim', hours: 1.2 }] },
                        "20000": { name: "Orta Bakım", parts: [{ name: 'Motor Yağı (2.6L)', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+yağ+filtresi" }, { name: 'Bujiler (2 adet)', cost: 900, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+buji" }], labor: [{ task: 'Yağ/filtre ve buji değişimi', hours: 1.8 }] }
                    },
                    "Ağır Bakım": {
                        "40000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (2.6L)', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+hava+filtresi" }, { name: 'Bujiler (2 adet)', cost: 900, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt07+buji" }, { name: 'Fren Hidroliği', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=dot4+fren+hidroliği" }], labor: [{ task: 'Tüm filtreler, bujiler, sıvılar ve subap ayarı', hours: 4.0 }] }
                    }
                }
            }
        },
        {
            name: "Yamaha MT-09",
            category: "Naked",
            specs: { 'Motor Hacmi': '890 cc', 'Beygir Gücü': '119 HP', 'Tork': '93 Nm', 'Sele Yüksekliği': '825 mm', 'Ağırlık': '189 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 950,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt09+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt09+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt09+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt09+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi, hava filtresi kontrolü', hours: 1.5 }] },
                        "20000": { name: "Orta Bakım", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt09+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt09+yağ+filtresi" }, { name: 'Bujiler (3 adet)', cost: 1500, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt09+buji" }], labor: [{ task: 'Yağ/filtre ve buji değişimi', hours: 2.2 }] }
                    },
                    "Ağır Bakım": {
                        "40000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt09+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt09+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt09+hava+filtresi" }, { name: 'Bujiler (3 adet)', cost: 1500, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+mt09+buji" }, { name: 'Soğutma Sıvısı', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=motosiklet+soğutma+sıvısı" }], labor: [{ task: 'Tüm filtreler, bujiler, sıvılar ve subap ayarı', hours: 4.5 }] }
                    }
                }
            }
        },
        {
            name: "Yamaha R25",
            category: "Racing",
            specs: { 'Motor Hacmi': '249 cc', 'Beygir Gücü': '36 HP', 'Tork': '23.6 Nm', 'Sele Yüksekliği': '780 mm', 'Ağırlık': '166 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 750,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.8L)', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r25+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve kontroller', hours: 0.7 }] }
                    },
                    "Periyodik Bakım": {
                        "5000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.8L)', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r25+motor+yağı" }, { name: 'Yağ Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r25+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 0.9 }] },
                        "10000": { name: "Kapsamlı Bakım", parts: [{ name: 'Motor Yağı (1.8L)', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r25+motor+yağı" }, { name: 'Yağ Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r25+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r25+hava+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.2 }] }
                    },
                    "Ağır Bakım": {
                        "20000": { name: "Subap Kontrolü", parts: [{ name: 'Motor Yağı (1.8L)', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r25+motor+yağı" }, { name: 'Yağ Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r25+yağ+filtresi" }, { name: 'Bujiler (2 adet)', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r25+buji" }, { name: 'Soğutma Sıvısı', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=motosiklet+soğutma+sıvısı" }], labor: [{ task: 'Yağ, filtre, buji ve sıvıların değişimi, subap ayarı', hours: 3.5 }] }
                    }
                }
            }
        },
        {
            name: "Yamaha R7",
            category: "Racing",
            specs: { 'Motor Hacmi': '689 cc', 'Beygir Gücü': '73.4 HP', 'Tork': '67 Nm', 'Sele Yüksekliği': '835 mm', 'Ağırlık': '188 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 900,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.6L)', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r7+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r7+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi, genel kontroller', hours: 0.9 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (2.6L)', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r7+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r7+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi, hava filtresi kontrolü', hours: 1.3 }] },
                        "20000": { name: "Orta Bakım", parts: [{ name: 'Motor Yağı (2.6L)', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r7+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r7+yağ+filtresi" }, { name: 'Bujiler (2 adet)', cost: 900, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+r7+buji" }], labor: [{ task: 'Yağ/filtre ve buji değişimi', hours: 2.0 }] }
                    }
                }
            }
        },
        {
            name: "Yamaha Ténéré 700",
            category: "Enduro",
            specs: { 'Motor Hacmi': '689 cc', 'Beygir Gücü': '73.4 HP', 'Tork': '68 Nm', 'Sele Yüksekliği': '875 mm', 'Ağırlık': '204 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 900,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.6L)', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tenere+700+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tenere+700+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 0.8 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (2.6L)', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tenere+700+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tenere+700+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tenere+700+hava+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi, hava filtresi kontrol/değişim', hours: 1.5 }] },
                        "20000": { name: "Orta Bakım", parts: [{ name: 'Motor Yağı (2.6L)', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tenere+700+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tenere+700+yağ+filtresi" }, { name: 'Bujiler (2 adet)', cost: 900, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tenere+700+buji" }], labor: [{ task: 'Yağ/filtre ve buji değişimi', hours: 2.0 }] }
                    }
                }
            }
        },
        {
            name: "Yamaha Tracer 9",
            category: "Naked",
            specs: { 'Motor Hacmi': '890 cc', 'Beygir Gücü': '119 HP', 'Tork': '93 Nm', 'Sele Yüksekliği': '810 mm', 'Ağırlık': '215 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 950,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tracer+9+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tracer+9+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tracer+9+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tracer+9+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi', hours: 1.5 }] }
                    }
                }
            }
        },
        {
            name: "Yamaha NMAX 155",
            category: "Scooter",
            specs: { 'Motor Hacmi': '155 cc', 'Beygir Gücü': '15.1 HP', 'Tork': '13.9 Nm', 'Sele Yüksekliği': '765 mm', 'Ağırlık': '131 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 650,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (0.9L)', cost: 320, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+nmax+155+motor+yağı" }], labor: [{ task: 'Yağ değişimi', hours: 0.5 }] }
                    },
                    "Periyodik Bakım": {
                        "6000": { name: "Sıvı Değişimi", parts: [{ name: 'Motor Yağı (0.9L)', cost: 320, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+nmax+155+motor+yağı" }, { name: 'Dişli Yağı', cost: 150, searchLink: "https://www.hepsiburada.com/ara?q=scooter+dişli+yağı" }], labor: [{ task: 'Sıvıların değişimi', hours: 0.8 }] },
                        "12000": { name: "Kapsamlı Bakım", parts: [{ name: 'Motor Yağı (0.9L)', cost: 320, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+nmax+155+motor+yağı" }, { name: 'Hava Filtresi', cost: 420, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+nmax+155+hava+filtresi" }, { name: 'Buji', cost: 380, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+nmax+155+buji" }], labor: [{ task: 'Yağ, filtre ve buji değişimi', hours: 1.2 }] }
                    }
                }
            }
        },
        {
            name: "Yamaha XMAX 250",
            category: "Scooter",
            specs: { 'Motor Hacmi': '249 cc', 'Beygir Gücü': '22.8 HP', 'Tork': '24.3 Nm', 'Sele Yüksekliği': '795 mm', 'Ağırlık': '180 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 750,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.5L)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xmax+250+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve rodaj kontrolleri', hours: 0.6 }] }
                    },
                    "Periyodik Bakım": {
                        "5000": { name: "Yağ Değişimi", parts: [{ name: 'Motor Yağı (1.5L)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xmax+250+motor+yağı" }], labor: [{ task: 'Yağ değişimi', hours: 0.5 }] },
                        "10000": { name: "Filtre Bakımı", parts: [{ name: 'Motor Yağı (1.5L)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xmax+250+motor+yağı" }, { name: 'Hava Filtresi', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xmax+250+hava+filtresi" }, { name: 'Varyatör Hava Filtresi', cost: 250, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xmax+250+varyatör+filtresi" }], labor: [{ task: 'Yağ ve filtrelerin değişimi', hours: 1.0 }] }
                    },
                    "Ağır Bakım": {
                        "20000": { name: "CVT Bakımı", parts: [{ name: 'Motor Yağı (1.5L)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xmax+250+motor+yağı" }, { name: 'V-Kayışı (V-Belt)', cost: 1500, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xmax+250+kayış" }, { name: 'Buji', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xmax+250+buji" }], labor: [{ task: 'Yağ, kayış ve buji değişimi', hours: 2.8 }] }
                    }
                }
            }
        },
        {
            name: "Yamaha TMAX Tech MAX",
            category: "Scooter",
            specs: { 'Motor Hacmi': '562 cc', 'Beygir Gücü': '47.6 HP', 'Tork': '55.7 Nm', 'Sele Yüksekliği': '800 mm', 'Ağırlık': '220 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 1000,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.9L)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tmax+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve rodaj kontrolleri', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Sıvı Değişimleri", parts: [{ name: 'Motor Yağı (2.9L)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tmax+motor+yağı" }, { name: 'Dişli Yağı', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=scooter+dişli+yağı" }], labor: [{ task: 'Sıvıların değişimi ve genel kontroller', hours: 1.5 }] }
                    },
                    "Ağır Bakım": {
                        "20000": { name: "CVT ve Ateşleme Bakımı", parts: [{ name: 'Motor Yağı (2.9L)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tmax+motor+yağı" }, { name: 'Hava Filtreleri (Motor+CVT)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tmax+hava+filtresi" }, { name: 'V-Kayışı (V-Belt)', cost: 2500, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tmax+kayış" }, { name: 'Bujiler (2 adet)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+tmax+buji" }], labor: [{ task: 'Yağ, filtreler, kayış ve buji değişimi', hours: 3.8 }] }
                    }
                }
            }
        },
        {
            name: "Yamaha XSR900",
            category: "Naked",
            specs: { 'Motor Hacmi': '890 cc', 'Beygir Gücü': '119 HP', 'Tork': '93 Nm', 'Sele Yüksekliği': '810 mm', 'Ağırlık': '193 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 950,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xsr900+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xsr900+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xsr900+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xsr900+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi', hours: 1.5 }] },
                        "20000": { name: "Orta Bakım", parts: [{ name: 'Motor Yağı (3.4L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xsr900+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xsr900+yağ+filtresi" }, { name: 'Bujiler (3 adet)', cost: 1500, searchLink: "https://www.hepsiburada.com/ara?q=yamaha+xsr900+buji" }], labor: [{ task: 'Yağ/filtre ve buji değişimi', hours: 2.2 }] }
                    }
                }
            }
        }
    ], Kawasaki: [
        {
            name: "Kawasaki Ninja 400",
            category: "Racing",
            specs: { 'Motor Hacmi': '399 cc', 'Beygir Gücü': '45 HP', 'Tork': '37 Nm', 'Sele Yüksekliği': '785 mm', 'Ağırlık': '168 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 800,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.6L)', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+ninja+400+motor+yağı" }, { name: 'Yağ Filtresi', cost: 380, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+ninja+400+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 0.8 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.6L)', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+ninja+400+motor+yağı" }, { name: 'Yağ Filtresi', cost: 380, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+ninja+400+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+ninja+400+hava+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.4 }] }
                    },
                    "Ağır Bakım": {
                        "24000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (1.6L)', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+ninja+400+motor+yağı" }, { name: 'Yağ Filtresi', cost: 380, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+ninja+400+yağ+filtresi" }, { name: 'Bujiler (2 adet)', cost: 900, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+ninja+400+buji" }], labor: [{ task: 'Yağ, filtre, buji değişimi ve subap kontrolü', hours: 3.2 }] }
                    }
                }
            }
        },
        {
            name: "Kawasaki Z900",
            category: "Naked",
            specs: { 'Motor Hacmi': '948 cc', 'Beygir Gücü': '125 HP', 'Tork': '98.6 Nm', 'Sele Yüksekliği': '820 mm', 'Ağırlık': '212 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 950,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (3.8L)', cost: 1400, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+z900+motor+yağı" }, { name: 'Yağ Filtresi', cost: 480, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+z900+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (3.8L)', cost: 1400, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+z900+motor+yağı" }, { name: 'Yağ Filtresi', cost: 480, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+z900+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+z900+hava+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.8 }] }
                    },
                    "Ağır Bakım": {
                        "24000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (3.8L)', cost: 1400, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+z900+motor+yağı" }, { name: 'Yağ Filtresi', cost: 480, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+z900+yağ+filtresi" }, { name: 'Bujiler (4 adet)', cost: 1800, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+z900+buji" }], labor: [{ task: 'Yağ, filtre, buji değişimi ve subap kontrolü', hours: 4.5 }] }
                    }
                }
            }
        },
        {
            name: "Kawasaki Versys 650",
            category: "Enduro",
            specs: { 'Motor Hacmi': '649 cc', 'Beygir Gücü': '67 HP', 'Tork': '61 Nm', 'Sele Yüksekliği': '845 mm', 'Ağırlık': '219 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 850,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.8L)', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+versys+650+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+versys+650+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 0.8 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.8L)', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+versys+650+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+versys+650+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=kawasaki+versys+650+hava+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.5 }] }
                    }
                }
            }
        }
    ],
    Ducati: [
        {
            name: "Ducati Panigale V4",
            category: "Racing",
            specs: { 'Motor Hacmi': '1103 cc', 'Beygir Gücü': '215.5 HP', 'Tork': '123.6 Nm', 'Sele Yüksekliği': '850 mm', 'Ağırlık': '198.5 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 1500,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (4L)', cost: 2200, searchLink: "https://www.hepsiburada.com/ara?q=ducati+panigale+v4+motor+yağı" }, { name: 'Yağ Filtresi', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=ducati+panigale+v4+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi, elektronik check-up', hours: 2.5 }] }
                    },
                    "Periyodik Bakım": {
                        "12000": { name: "Yıllık Bakım", parts: [{ name: 'Motor Yağı (4L)', cost: 2200, searchLink: "https://www.hepsiburada.com/ara?q=ducati+panigale+v4+motor+yağı" }, { name: 'Yağ Filtresi', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=ducati+panigale+v4+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi ve genel kontroller', hours: 3.0 }] }
                    },
                    "Ağır Bakım": {
                        "24000": { name: "Desmo Servisi", parts: [{ name: 'Motor Yağı (4L)', cost: 2200, searchLink: "https://www.hepsiburada.com/ara?q=ducati+panigale+v4+motor+yağı" }, { name: 'Yağ Filtresi', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=ducati+panigale+v4+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 1500, searchLink: "https://www.hepsiburada.com/ara?q=ducati+panigale+v4+hava+filtresi" }, { name: 'Bujiler (4 adet)', cost: 2500, searchLink: "https://www.hepsiburada.com/ara?q=ducati+panigale+v4+buji" }], labor: [{ task: 'Tüm standart bakımlar ve Desmodromik subap ayarı', hours: 8.0 }] }
                    }
                }
            }
        },
        {
            name: "Ducati Monster",
            category: "Naked",
            specs: { 'Motor Hacmi': '937 cc', 'Beygir Gücü': '111 HP', 'Tork': '93 Nm', 'Sele Yüksekliği': '820 mm', 'Ağırlık': '188 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 1300,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (3.3L)', cost: 1800, searchLink: "https://www.hepsiburada.com/ara?q=ducati+monster+motor+yağı" }, { name: 'Yağ Filtresi', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=ducati+monster+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 2.0 }] }
                    },
                    "Periyodik Bakım": {
                        "15000": { name: "Yıllık Bakım", parts: [{ name: 'Motor Yağı (3.3L)', cost: 1800, searchLink: "https://www.hepsiburada.com/ara?q=ducati+monster+motor+yağı" }, { name: 'Yağ Filtresi', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=ducati+monster+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi ve genel kontroller', hours: 2.8 }] }
                    },
                    "Ağır Bakım": {
                        "30000": { name: "Desmo Servisi", parts: [{ name: 'Motor Yağı (3.3L)', cost: 1800, searchLink: "https://www.hepsiburada.com/ara?q=ducati+monster+motor+yağı" }, { name: 'Yağ Filtresi', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=ducati+monster+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 1300, searchLink: "https://www.hepsiburada.com/ara?q=ducati+monster+hava+filtresi" }, { name: 'Bujiler (2 adet)', cost: 1400, searchLink: "https://www.hepsiburada.com/ara?q=ducati+monster+buji" }], labor: [{ task: 'Tüm standart bakımlar ve Desmodromik subap ayarı', hours: 6.0 }] }
                    }
                }
            }
        },
        {
            name: "Ducati Multistrada V4",
            category: "Enduro",
            specs: { 'Motor Hacmi': '1158 cc', 'Beygir Gücü': '170 HP', 'Tork': '125 Nm', 'Sele Yüksekliği': '840 mm', 'Ağırlık': '240 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 1400,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (4.5L)', cost: 2500, searchLink: "https://www.hepsiburada.com/ara?q=ducati+multistrada+v4+motor+yağı" }, { name: 'Yağ Filtresi', cost: 850, searchLink: "https://www.hepsiburada.com/ara?q=ducati+multistrada+v4+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 2.2 }] }
                    },
                    "Periyodik Bakım": {
                        "15000": { name: "Yıllık Bakım", parts: [{ name: 'Motor Yağı (4.5L)', cost: 2500, searchLink: "https://www.hepsiburada.com/ara?q=ducati+multistrada+v4+motor+yağı" }, { name: 'Yağ Filtresi', cost: 850, searchLink: "https://www.hepsiburada.com/ara?q=ducati+multistrada+v4+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi ve genel kontroller', hours: 3.0 }] }
                    },
                    "Ağır Bakım": {
                        "60000": { name: "Büyük Subap Servisi", parts: [{ name: 'Hava Filtresi', cost: 1600, searchLink: "https://www.hepsiburada.com/ara?q=ducati+multistrada+v4+hava+filtresi" }, { name: 'Bujiler (4 adet)', cost: 2800, searchLink: "https://www.hepsiburada.com/ara?q=ducati+multistrada+v4+buji" }], labor: [{ task: 'Tüm standart bakımlar ve komple subap ayarı', hours: 9.0 }] }
                    }
                }
            }
        }
    ],
    BMW: [
        {
            name: "BMW S1000RR",
            category: "Racing",
            specs: { 'Motor Hacmi': '999 cc', 'Beygir Gücü': '210 HP', 'Tork': '113 Nm', 'Sele Yüksekliği': '824 mm', 'Ağırlık': '197 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 1400,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (4L)', cost: 2000, searchLink: "https://www.hepsiburada.com/ara?q=bmw+s1000rr+motor+yağı" }, { name: 'Yağ Filtresi', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=bmw+s1000rr+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi ve ilk kontroller', hours: 2.0 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Yıllık Bakım", parts: [{ name: 'Motor Yağı (4L)', cost: 2000, searchLink: "https://www.hepsiburada.com/ara?q=bmw+s1000rr+motor+yağı" }, { name: 'Yağ Filtresi', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=bmw+s1000rr+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi ve genel kontroller', hours: 2.5 }] }
                    },
                    "Ağır Bakım": {
                        "30000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (4L)', cost: 2000, searchLink: "https://www.hepsiburada.com/ara?q=bmw+s1000rr+motor+yağı" }, { name: 'Yağ Filtresi', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=bmw+s1000rr+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 1400, searchLink: "https://www.hepsiburada.com/ara?q=bmw+s1000rr+hava+filtresi" }, { name: 'Bujiler (4 adet)', cost: 2400, searchLink: "https://www.hepsiburada.com/ara?q=bmw+s1000rr+buji" }], labor: [{ task: 'Tüm standart bakımlar ve subap ayarı', hours: 7.0 }] }
                    }
                }
            }
        },
        {
            name: "BMW R1250GS Adventure",
            category: "Enduro",
            specs: { 'Motor Hacmi': '1254 cc', 'Beygir Gücü': '136 HP', 'Tork': '143 Nm', 'Sele Yüksekliği': '890 mm', 'Ağırlık': '268 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 1300,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (4L)', cost: 2000, searchLink: "https://www.hepsiburada.com/ara?q=bmw+r1250gs+motor+yağı" }, { name: 'Yağ Filtresi', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=bmw+r1250gs+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi ve ilk kontroller', hours: 1.8 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Yıllık Bakım", parts: [{ name: 'Motor Yağı (4L)', cost: 2000, searchLink: "https://www.hepsiburada.com/ara?q=bmw+r1250gs+motor+yağı" }, { name: 'Yağ Filtresi', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=bmw+r1250gs+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi ve genel kontroller', hours: 2.2 }] }
                    },
                    "Ağır Bakım": {
                        "20000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (4L)', cost: 2000, searchLink: "https://www.hepsiburada.com/ara?q=bmw+r1250gs+motor+yağı" }, { name: 'Yağ Filtresi', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=bmw+r1250gs+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=bmw+r1250gs+hava+filtresi" }, { name: 'Şanzıman Yağı', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=motosiklet+şanzıman+yağı" }, { name: 'Bujiler (2 adet)', cost: 1500, searchLink: "https://www.hepsiburada.com/ara?q=bmw+r1250gs+buji" }], labor: [{ task: 'Tüm standart bakımlar ve subap ayarı', hours: 6.0 }] }
                    }
                }
            }
        }
    ], Suzuki: [
        {
            name: "Suzuki Hayabusa",
            category: "Racing",
            specs: { 'Motor Hacmi': '1340 cc', 'Beygir Gücü': '190 HP', 'Tork': '150 Nm', 'Sele Yüksekliği': '800 mm', 'Ağırlık': '264 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 1100,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (4.2L)', cost: 1600, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+hayabusa+motor+yağı" }, { name: 'Yağ Filtresi', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+hayabusa+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.5 }] }
                    },
                    "Periyodik Bakım": {
                        "6000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (4.2L)', cost: 1600, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+hayabusa+motor+yağı" }, { name: 'Yağ Filtresi', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+hayabusa+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.2 }] }
                    },
                    "Ağır Bakım": {
                        "12000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (4.2L)', cost: 1600, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+hayabusa+motor+yağı" }, { name: 'Yağ Filtresi', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+hayabusa+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 1000, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+hayabusa+hava+filtresi" }, { name: 'Bujiler (4 adet)', cost: 1800, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+hayabusa+buji" }], labor: [{ task: 'Tüm filtreler ve bujiler değişimi', hours: 3.0 }] }
                    }
                }
            }
        },
        {
            name: "Suzuki V-Strom 650",
            category: "Enduro",
            specs: { 'Motor Hacmi': '645 cc', 'Beygir Gücü': '71 HP', 'Tork': '62 Nm', 'Sele Yüksekliği': '835 mm', 'Ağırlık': '213 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 800,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.7L)', cost: 900, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+vstrom+650+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+vstrom+650+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "6000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (2.7L)', cost: 900, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+vstrom+650+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+vstrom+650+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 0.8 }] },
                        "12000": { name: "Kapsamlı Bakım", parts: [{ name: 'Motor Yağı (2.7L)', cost: 900, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+vstrom+650+motor+yağı" }, { name: 'Yağ Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+vstrom+650+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+vstrom+650+hava+filtresi" }, { name: 'Bujiler (2 adet)', cost: 850, searchLink: "https://www.hepsiburada.com/ara?q=suzuki+vstrom+650+buji" }], labor: [{ task: 'Tüm filtreler ve bujiler değişimi', hours: 2.0 }] }
                    }
                }
            }
        }
    ],
    KTM: [
        {
            name: "KTM 390 Duke",
            category: "Naked",
            specs: { 'Motor Hacmi': '373 cc', 'Beygir Gücü': '44 HP', 'Tork': '37 Nm', 'Sele Yüksekliği': '820 mm', 'Ağırlık': '150 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 850,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.7L)', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=ktm+duke+390+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=ktm+duke+390+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "7500": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.7L)', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=ktm+duke+390+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=ktm+duke+390+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.2 }] }
                    },
                    "Ağır Bakım": {
                        "15000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (1.7L)', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=ktm+duke+390+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=ktm+duke+390+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=ktm+duke+390+hava+filtresi" }, { name: 'Buji', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=ktm+duke+390+buji" }], labor: [{ task: 'Tüm filtreler, buji değişimi ve subap kontrolü', hours: 3.5 }] }
                    }
                }
            }
        },
        {
            name: "KTM 890 Adventure",
            category: "Enduro",
            specs: { 'Motor Hacmi': '889 cc', 'Beygir Gücü': '105 HP', 'Tork': '100 Nm', 'Sele Yüksekliği': '850 mm', 'Ağırlık': '196 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 950,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.8L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=ktm+890+adventure+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=ktm+890+adventure+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.5 }] }
                    },
                    "Ağır Bakım": {
                        "15000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (2.8L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=ktm+890+adventure+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=ktm+890+adventure+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=ktm+890+adventure+hava+filtresi" }, { name: 'Bujiler (2 adet)', cost: 1000, searchLink: "https://www.hepsiburada.com/ara?q=ktm+890+adventure+buji" }], labor: [{ task: 'Tüm filtreler, buji değişimi ve genel kontroller', hours: 3.0 }] }
                    }
                }
            }
        }
    ],
    Aprilia: [
        {
            name: "Aprilia RS 660",
            category: "Racing",
            specs: { 'Motor Hacmi': '659 cc', 'Beygir Gücü': '100 HP', 'Tork': '67 Nm', 'Sele Yüksekliği': '820 mm', 'Ağırlık': '183 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 1200,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.2L)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=aprilia+rs+660+motor+yağı" }, { name: 'Yağ Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=aprilia+rs+660+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.5 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Yıllık Bakım", parts: [{ name: 'Motor Yağı (2.2L)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=aprilia+rs+660+motor+yağı" }, { name: 'Yağ Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=aprilia+rs+660+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi ve genel kontroller', hours: 2.0 }] }
                    },
                    "Ağır Bakım": {
                        "20000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (2.2L)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=aprilia+rs+660+motor+yağı" }, { name: 'Yağ Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=aprilia+rs+660+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 900, searchLink: "https://www.hepsiburada.com/ara?q=aprilia+rs+660+hava+filtresi" }, { name: 'Bujiler (2 adet)', cost: 1300, searchLink: "https://www.hepsiburada.com/ara?q=aprilia+rs+660+buji" }], labor: [{ task: 'Tüm standart bakımlar ve subap ayarı', hours: 4.0 }] }
                    }
                }
            }
        }
    ],
    Triumph: [
        {
            name: "Triumph Street Triple 765 R",
            category: "Naked",
            specs: { 'Motor Hacmi': '765 cc', 'Beygir Gücü': '120 HP', 'Tork': '80 Nm', 'Sele Yüksekliği': '825 mm', 'Ağırlık': '189 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 1250,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (3.2L)', cost: 1500, searchLink: "https://www.hepsiburada.com/ara?q=triumph+street+triple+765+motor+yağı" }, { name: 'Yağ Filtresi', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=triumph+street+triple+765+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.2 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Yıllık Bakım", parts: [{ name: 'Motor Yağı (3.2L)', cost: 1500, searchLink: "https://www.hepsiburada.com/ara?q=triumph+street+triple+765+motor+yağı" }, { name: 'Yağ Filtresi', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=triumph+street+triple+765+yağ+filtresi" }], labor: [{ task: 'Yağ/filtre değişimi ve genel kontroller', hours: 1.8 }] }
                    },
                    "Ağır Bakım": {
                        "20000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (3.2L)', cost: 1500, searchLink: "https://www.hepsiburada.com/ara?q=triumph+street+triple+765+motor+yağı" }, { name: 'Yağ Filtresi', cost: 650, searchLink: "https://www.hepsiburada.com/ara?q=triumph+street+triple+765+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=triumph+street+triple+765+hava+filtresi" }, { name: 'Bujiler (3 adet)', cost: 1800, searchLink: "https://www.hepsiburada.com/ara?q=triumph+street+triple+765+buji" }], labor: [{ task: 'Tüm standart bakımlar ve subap ayarı', hours: 4.5 }] }
                    }
                }
            }
        }
    ], Husqvarna: [
        {
            name: "Husqvarna Svartpilen 401",
            category: "Naked",
            specs: { 'Motor Hacmi': '373 cc', 'Beygir Gücü': '44 HP', 'Tork': '37 Nm', 'Sele Yüksekliği': '835 mm', 'Ağırlık': '152 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 850,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.7L)', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+svartpilen+401+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+svartpilen+401+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "7500": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.7L)', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+svartpilen+401+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+svartpilen+401+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.2 }] }
                    },
                    "Ağır Bakım": {
                        "15000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (1.7L)', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+svartpilen+401+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+svartpilen+401+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+svartpilen+401+hava+filtresi" }, { name: 'Buji', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+svartpilen+401+buji" }], labor: [{ task: 'Tüm filtreler, buji değişimi ve subap kontrolü', hours: 3.5 }] }
                    }
                }
            }
        },
        {
            name: "Husqvarna Vitpilen 401",
            category: "Naked",
            specs: { 'Motor Hacmi': '373 cc', 'Beygir Gücü': '44 HP', 'Tork': '37 Nm', 'Sele Yüksekliği': '835 mm', 'Ağırlık': '151 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 850,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.7L)', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+vitpilen+401+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+vitpilen+401+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.0 }] }
                    },
                    "Periyodik Bakım": {
                        "7500": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.7L)', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+vitpilen+401+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+vitpilen+401+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.2 }] }
                    },
                    "Ağır Bakım": {
                        "15000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (1.7L)', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+vitpilen+401+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+vitpilen+401+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+vitpilen+401+hava+filtresi" }, { name: 'Buji', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+vitpilen+401+buji" }], labor: [{ task: 'Tüm filtreler, buji değişimi ve subap kontrolü', hours: 3.5 }] }
                    }
                }
            }
        },
        {
            name: "Husqvarna 701 Enduro",
            category: "Enduro",
            specs: { 'Motor Hacmi': '692 cc', 'Beygir Gücü': '74 HP', 'Tork': '73.5 Nm', 'Sele Yüksekliği': '925 mm', 'Ağırlık': '147 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 950,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.7L)', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+701+enduro+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+701+enduro+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.2 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (1.7L)', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+701+enduro+motor+yağı" }, { name: 'Yağ Filtreleri (2 adet)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+701+enduro+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+701+enduro+hava+filtresi" }, { name: 'Bujiler (2 adet)', cost: 900, searchLink: "https://www.hepsiburada.com/ara?q=husqvarna+701+enduro+buji" }], labor: [{ task: 'Tüm filtreler, bujiler ve subap kontrolü', hours: 4.0 }] }
                    }
                }
            }
        }
    ],
    Vespa: [
        {
            name: "Vespa Primavera 150",
            category: "Scooter",
            specs: { 'Motor Hacmi': '155 cc', 'Beygir Gücü': '12.9 HP', 'Tork': '12.8 Nm', 'Sele Yüksekliği': '790 mm', 'Ağırlık': '126 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 750,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1L)', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=vespa+primavera+150+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve kontroller', hours: 0.6 }] }
                    },
                    "Periyodik Bakım": {
                        "5000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1L)', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=vespa+primavera+150+motor+yağı" }, { name: 'Dişli Yağı', cost: 200, searchLink: "https://www.hepsiburada.com/ara?q=scooter+dişli+yağı" }], labor: [{ task: 'Sıvıların değişimi', hours: 0.9 }] }
                    },
                    "Ağır Bakım": {
                        "10000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (1L)', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=vespa+primavera+150+motor+yağı" }, { name: 'Hava Filtresi', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=vespa+primavera+150+hava+filtresi" }, { name: 'Varyatör Kayışı', cost: 1300, searchLink: "https://www.hepsiburada.com/ara?q=vespa+primavera+150+kayış" }], labor: [{ task: 'Yağ, filtre ve kayış değişimi', hours: 2.5 }] }
                    }
                }
            }
        },
        {
            name: "Vespa GTS 300 Super",
            category: "Scooter",
            specs: { 'Motor Hacmi': '278 cc', 'Beygir Gücü': '23.8 HP', 'Tork': '26 Nm', 'Sele Yüksekliği': '790 mm', 'Ağırlık': '160 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 850,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.3L)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=vespa+gts+300+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve kontroller', hours: 0.7 }] }
                    },
                    "Periyodik Bakım": {
                        "10000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.3L)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=vespa+gts+300+motor+yağı" }, { name: 'Yağ Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=vespa+gts+300+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=vespa+gts+300+hava+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.5 }] }
                    },
                    "Ağır Bakım": {
                        "20000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (1.3L)', cost: 500, searchLink: "https://www.hepsiburada.com/ara?q=vespa+gts+300+motor+yağı" }, { name: 'Yağ Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=vespa+gts+300+yağ+filtresi" }, { name: 'Varyatör Kayışı', cost: 1800, searchLink: "https://www.hepsiburada.com/ara?q=vespa+gts+300+kayış" }, { name: 'Buji', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=vespa+gts+300+buji" }], labor: [{ task: 'Tüm ana parçaların değişimi', hours: 3.0 }] }
                    }
                }
            }
        }
    ],
    CFMOTO: [
        {
            name: "CFMOTO 250 SR",
            category: "Racing",
            specs: { 'Motor Hacmi': '249 cc', 'Beygir Gücü': '27.5 HP', 'Tork': '22 Nm', 'Sele Yüksekliği': '780 mm', 'Ağırlık': '165 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 700,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.5L)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250sr+motor+yağı" }, { name: 'Yağ Filtresi', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250sr+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 0.8 }] }
                    },
                    "Periyodik Bakım": {
                        "5000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.5L)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250sr+motor+yağı" }, { name: 'Yağ Filtresi', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250sr+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.0 }] },
                        "10000": { name: "Kapsamlı Bakım", parts: [{ name: 'Motor Yağı (1.5L)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250sr+motor+yağı" }, { name: 'Yağ Filtresi', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250sr+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250sr+hava+filtresi" }, { name: 'Buji', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250sr+buji" }], labor: [{ task: 'Tüm filtreler ve buji değişimi', hours: 1.5 }] }
                    }
                }
            }
        },
        {
            name: "CFMOTO 250 NK",
            category: "Naked",
            specs: { 'Motor Hacmi': '249 cc', 'Beygir Gücü': '27.5 HP', 'Tork': '22 Nm', 'Sele Yüksekliği': '795 mm', 'Ağırlık': '151 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 700,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.5L)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250nk+motor+yağı" }, { name: 'Yağ Filtresi', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250nk+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 0.8 }] }
                    },
                    "Periyodik Bakım": {
                        "5000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.5L)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250nk+motor+yağı" }, { name: 'Yağ Filtresi', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250nk+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtreler değişimi', hours: 1.0 }] },
                        "10000": { name: "Kapsamlı Bakım", parts: [{ name: 'Motor Yağı (1.5L)', cost: 550, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250nk+motor+yağı" }, { name: 'Yağ Filtresi', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250nk+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 350, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250nk+hava+filtresi" }, { name: 'Buji', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+250nk+buji" }], labor: [{ task: 'Tüm filtreler ve buji değişimi', hours: 1.5 }] }
                    }
                }
            }
        },
        {
            name: "CFMOTO 800MT",
            category: "Enduro",
            specs: { 'Motor Hacmi': '799 cc', 'Beygir Gücü': '95 HP', 'Tork': '77 Nm', 'Sele Yüksekliği': '825 mm', 'Ağırlık': '231 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 900,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.8L)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+800mt+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+800mt+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.2 }] }
                    },
                    "Ağır Bakım": {
                        "15000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (2.8L)', cost: 1100, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+800mt+motor+yağı" }, { name: 'Yağ Filtresi', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+800mt+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+800mt+hava+filtresi" }, { name: 'Bujiler (2 adet)', cost: 950, searchLink: "https://www.hepsiburada.com/ara?q=cfmoto+800mt+buji" }], labor: [{ task: 'Tüm filtreler, bujiler ve genel kontroller', hours: 3.2 }] }
                    }
                }
            }
        }
    ], Bajaj: [
        {
            name: "Bajaj Pulsar NS200",
            category: "Naked",
            specs: { 'Motor Hacmi': '199.5 cc', 'Beygir Gücü': '24.5 HP', 'Tork': '18.7 Nm', 'Sele Yüksekliği': '805 mm', 'Ağırlık': '156 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 600,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "750": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.2L)', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+pulsar+ns200+motor+yağı" }], labor: [{ task: 'Yağ değişimi ve kontroller', hours: 0.7 }] }
                    },
                    "Periyodik Bakım": {
                        "5000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.2L)', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+pulsar+ns200+motor+yağı" }, { name: 'Yağ Filtresi', cost: 150, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+pulsar+ns200+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.0 }] }
                    },
                    "Ağır Bakım": {
                        "10000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (1.2L)', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+pulsar+ns200+motor+yağı" }, { name: 'Yağ Filtresi', cost: 150, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+pulsar+ns200+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 250, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+pulsar+ns200+hava+filtresi" }, { name: 'Bujiler (3 adet)', cost: 750, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+pulsar+ns200+buji" }], labor: [{ task: 'Tüm filtreler ve bujiler değişimi', hours: 2.5 }] }
                    }
                }
            }
        },
        {
            name: "Bajaj Dominar 400 UG",
            category: "Naked",
            specs: { 'Motor Hacmi': '373 cc', 'Beygir Gücü': '40 HP', 'Tork': '35 Nm', 'Sele Yüksekliği': '800 mm', 'Ağırlık': '187 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 700,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1000": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1.7L)', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+dominar+400+motor+yağı" }, { name: 'Yağ Filtresi', cost: 200, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+dominar+400+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 0.9 }] }
                    },
                    "Periyodik Bakım": {
                        "5000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1.7L)', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+dominar+400+motor+yağı" }, { name: 'Yağ Filtresi', cost: 200, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+dominar+400+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi', hours: 1.1 }] }
                    },
                    "Ağır Bakım": {
                        "10000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (1.7L)', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+dominar+400+motor+yağı" }, { name: 'Yağ Filtresi', cost: 200, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+dominar+400+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+dominar+400+hava+filtresi" }, { name: 'Buji', cost: 450, searchLink: "https://www.hepsiburada.com/ara?q=bajaj+dominar+400+buji" }], labor: [{ task: 'Tüm filtreler, bujiler ve subap ayarı kontrolü', hours: 3.0 }] }
                    }
                }
            }
        }
    ],
    Mondial: [
        {
            name: "Mondial Drift L",
            category: "Naked",
            specs: { 'Motor Hacmi': '125 cc', 'Beygir Gücü': '9.5 HP', 'Tork': '9 Nm', 'Sele Yüksekliği': '770 mm', 'Ağırlık': '124 kg', 'ABS Durumu': 'Yok (CBS)' },
            maintenance: {
                baseLaborCostPerHour: 500,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "500": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (1L)', cost: 250, searchLink: "https://www.hepsiburada.com/ara?q=10w40+motosiklet+yağı" }], labor: [{ task: 'Yağ değişimi ve kontroller', hours: 0.5 }] }
                    },
                    "Periyodik Bakım": {
                        "2500": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (1L)', cost: 250, searchLink: "https://www.hepsiburada.com/ara?q=10w40+motosiklet+yağı" }, { name: 'Buji', cost: 150, searchLink: "https://www.hepsiburada.com/ara?q=cr7hsa+buji" }], labor: [{ task: 'Yağ ve buji değişimi', hours: 0.8 }] },
                        "5000": { name: "Kapsamlı Bakım", parts: [{ name: 'Motor Yağı (1L)', cost: 250, searchLink: "https://www.hepsiburada.com/ara?q=10w40+motosiklet+yağı" }, { name: 'Hava Filtresi', cost: 200, searchLink: "https://www.hepsiburada.com/ara?q=mondial+drift+hava+filtresi" }], labor: [{ task: 'Yağ ve hava filtresi değişimi', hours: 1.0 }] }
                    }
                }
            }
        }
    ],
    "Harley-Davidson": [
        {
            name: "Harley-Davidson Iron 883",
            category: "Cruiser",
            specs: { 'Motor Hacmi': '883 cc', 'Beygir Gücü': '51 HP', 'Tork': '68 Nm', 'Sele Yüksekliği': '760 mm', 'Ağırlık': '256 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 1500,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "1600": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2.6L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=harley+davidson+20w50+yağ" }, { name: 'Yağ Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=harley+davidson+sportster+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi, genel kontroller', hours: 1.5 }] }
                    },
                    "Periyodik Bakım": {
                        "8000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (2.6L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=harley+davidson+20w50+yağ" }, { name: 'Yağ Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=harley+davidson+sportster+yağ+filtresi" }, { name: 'Şanzıman Yağı', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=harley+davidson+şanzıman+yağı" }], labor: [{ task: 'Tüm yağların ve filtrenin değişimi', hours: 2.0 }] }
                    },
                    "Ağır Bakım": {
                        "16000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (2.6L)', cost: 1200, searchLink: "https://www.hepsiburada.com/ara?q=harley+davidson+20w50+yağ" }, { name: 'Yağ Filtresi', cost: 600, searchLink: "https://www.hepsiburada.com/ara?q=harley+davidson+sportster+yağ+filtresi" }, { name: 'Bujiler (2 adet)', cost: 800, searchLink: "https://www.hepsiburada.com/ara?q=harley+davidson+sportster+buji" }], labor: [{ task: 'Yağ, filtre ve buji değişimi', hours: 2.5 }] }
                    }
                }
            }
        }
    ],
    "Royal Enfield": [
        {
            name: "Royal Enfield Himalayan",
            category: "Enduro",
            specs: { 'Motor Hacmi': '411 cc', 'Beygir Gücü': '24.3 HP', 'Tork': '32 Nm', 'Sele Yüksekliği': '800 mm', 'Ağırlık': '199 kg', 'ABS Durumu': 'Standart' },
            maintenance: {
                baseLaborCostPerHour: 750,
                maintenanceCategories: {
                    "İlk Bakım": {
                        "500": { name: "Rodaj Bakımı", parts: [{ name: 'Motor Yağı (2L)', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=royal+enfield+himalayan+motor+yağı" }, { name: 'Yağ Filtresi', cost: 250, searchLink: "https://www.hepsiburada.com/ara?q=royal+enfield+himalayan+yağ+filtresi" }], labor: [{ task: 'Yağ ve filtre değişimi, subap ayarı', hours: 1.5 }] }
                    },
                    "Periyodik Bakım": {
                        "5000": { name: "Standart Bakım", parts: [{ name: 'Motor Yağı (2L)', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=royal+enfield+himalayan+motor+yağı" }], labor: [{ task: 'Yağ değişimi', hours: 0.8 }] }
                    },
                    "Ağır Bakım": {
                        "10000": { name: "Büyük Bakım", parts: [{ name: 'Motor Yağı (2L)', cost: 700, searchLink: "https://www.hepsiburada.com/ara?q=royal+enfield+himalayan+motor+yağı" }, { name: 'Yağ Filtresi', cost: 250, searchLink: "https://www.hepsiburada.com/ara?q=royal+enfield+himalayan+yağ+filtresi" }, { name: 'Hava Filtresi', cost: 400, searchLink: "https://www.hepsiburada.com/ara?q=royal+enfield+himalayan+hava+filtresi" }, { name: 'Buji', cost: 300, searchLink: "https://www.hepsiburada.com/ara?q=royal+enfield+himalayan+buji" }], labor: [{ task: 'Tüm filtreler, buji ve subap ayarı', hours: 3.0 }] }
                    }
                }
            }
        }
    ]
};// ----- BU KISIMDAN SONRASI, YUKARIDAKİ TÜM MODELLERİ İŞLEYEN KODDUR -----

const motorcyclesData = [];
let idCounter = 1;
let videoCounters = {};

for (const brandName in brandModels) {
    if (brandModels[brandName] && brandModels[brandName].length > 0) {
        videoCounters[brandName.toLowerCase()] = 1;
        brandModels[brandName].forEach(model => {
            const imageName = `gorsel${idCounter}`;
            const accelVideo = videoCounters[brandName.toLowerCase()] || 1;
            const topSpeedVideo = accelVideo + 1;
            const seatHeightVideo = accelVideo + 2;
            const techReviewVideo = accelVideo + 3;

            motorcyclesData.push({
                id: idCounter,
                name: model.name,
                brand: brandName,
                category: model.category,
                image: `images/${imageName}.png`,
                imagePlaceholder: imageName,
                specs: model.specs || {},
                videos: {
                    acceleration: `videos/${brandName.toLowerCase()}${accelVideo}.mp4`,
                    topSpeed: `videos/${brandName.toLowerCase()}${topSpeedVideo}.mp4`,
                    seatHeight: `videos/${brandName.toLowerCase()}${seatHeightVideo}.mp4`,
                    techReview: `videos/${brandName.toLowerCase()}${techReviewVideo}.mp4`
                },
                maintenance: model.maintenance
            });
            videoCounters[brandName.toLowerCase()] += 4;
            idCounter++;
        });
    }
} export const motorcycles = motorcyclesData;

export const forumCategories = [
    "Genel Sohbet",
    "Motosiklet Modelleri",
    "Arıza ve Bakım",
    "Ekipman ve Aksesuar",
    "Gezi ve Rotalar",
    "Teknik Bilgiler"
];

export const rankSystem = [
    { level: 1, name: 'Yeni Üye', threshold: 0, color: 'text-gray-400', frame: 'images/level1.png' },
    { level: 2, name: 'Meraklı Motorcu', threshold: 10, color: 'text-cyan-400', frame: 'images/level2.png' },
    { level: 3, name: 'Tecrübeli Sürücü', threshold: 25, color: 'text-blue-400', frame: 'images/level3.png' },
    { level: 4, name: 'Asfalt Kovboyu', threshold: 50, color: 'text-green-400', frame: 'images/level4.png' },
    { level: 5, name: 'Yol Fatihi', threshold: 100, color: 'text-yellow-400', frame: 'images/level5.png' },
    { level: 6, name: 'Viraj Ustası', threshold: 200, color: 'text-indigo-400', frame: 'images/level6.png' },
    { level: 7, name: 'Forum Gurusu', threshold: 350, color: 'text-purple-400', frame: 'images/level7.png' },
    { level: 8, name: 'Sıra Dışı Motorcu', threshold: 500, color: 'text-pink-400', frame: 'images/level8.png' },
    { level: 9, name: 'Topluluk Lideri', threshold: 750, color: 'text-red-500', frame: 'images/level9.png' },
    { level: 10, name: 'Efsane', threshold: 1000, color: 'text-orange-500', frame: 'images/level10.png' }
]; export const blogPosts = [
    {
        id: 4,
        title: "Yamaha, 2025'e Damga Vuracak R9 Modelini Tanıttı!",
        summary: "Yamaha, merakla beklenen yeni Supersport modeli R9'u resmen duyurdu. Eleştirmenlerce çok beğenilen CP3 motor bloğuna sahip olan R9, R-Serisi'nde yeni bir sayfa açarak R6'nın mirasını devralmaya hazırlanıyor.",
        image: "images/blog/yamaha-r9.jpg",
        authorAvatar: "images/avatars/motoruh.jpg",
        authorBio: "Motosiklet dünyasındaki en son haberleri ve gelişmeleri takip eden tutkulu bir ekip.",
        link: "blog-detail.html?slug=yamaha-2025-e-damga-vuracak-r9-modelini-tanitti",
        category: "Yeni Model",
        date: "2025-09-05",
        author: "MotoRuh Ekibi",
        featured: true,
        views: 2840,
        content: `
            <p class="text-xl leading-relaxed text-slate-300 mb-6">Yamaha, merakla beklenen yeni Supersport modeli R9'u resmen duyurdu. Eleştirmenlerce çok beğenilen CP3 motor bloğuna sahip olan R9, R-Serisi'nde yeni bir sayfa açarak R6'nın mirasını devralmaya hazırlanıyor.</p>
            <p class="mb-6">Uzun süredir motosiklet camiasında dedikoduları dolaşan ve R6'nın üretimden kalkmasıyla oluşan boşluğu doldurması beklenen R9, sonunda resmi olarak tanıtıldı. MT-09 ve TRACER 9 gibi modellerden tanıdığımız 890cc'lik 3 silindirli CP3 motor bloğu, bu yeni şasiyle birleşerek sürücülere hem yolda hem de pistte unutulmaz bir deneyim vaat ediyor.</p>
            <img src="images/blog/yamaha-r9.jpg" alt="Yamaha R9" class="my-8 rounded-xl shadow-lg">
            <h2 class="text-3xl font-bold font-oswald text-white mb-4 mt-6">Tasarım ve Aerodinami</h2>
            <p class="mb-6">R9'un tasarım dili, Yamaha'nın R-Serisi'nin agresif ve keskin hatlarını taşıyor. Özellikle R1'den ilham alan ön kafa yapısı ve kanatçıklar, yüksek hızlarda daha iyi bir yol tutuşu sağlamak için geliştirilmiş. Yamaha mühendisleri, aerodinamik verimliliğin bu modeldeki en önemli önceliklerden biri olduğunu belirtiyor.</p>
            <h2 class="text-3xl font-bold font-oswald text-white mb-4 mt-6">Teknik Özellikler ve Donanım</h2>
            <p>CP3 motorunun torklu yapısı, ayarlanabilir süspansiyonlar ve son nesil elektronik yardımcılar (çekiş kontrolü, kaydırmalı debriyaj, sürüş modları vb.) ile birleştiğinde, R9'un sınıfında liderliğe oynaması bekleniyor. Motosikletin tam teknik detayları ve fiyatı ise önümüzdeki haftalarda açıklanacak.</p>
        `
    },
    { id: 5, title: "Kawasaki'den Orta Siklete Yeni Soluk: Ninja 500", summary: "Kawasaki, popüler Ninja serisini 2025 için yeniledi ve Ninja 400'ün yerini alacak olan Ninja 500 modelini tanıttı. Artan hacmi ve modern tasarımıyla A2 ehliyet sınıfında liderliği hedefliyor.", image: "images/blog/kawasaki-ninja-500.jpg", authorAvatar: "images/avatars/can-duru.jpg", authorBio: "Uzun yol tecrübelerini ve motosiklet testlerini okuyucularıyla paylaşan deneyimli bir sürücü.", link: "blog-detail.html?id=5", category: "Yeni Model", date: "2025-09-02", author: "Can Duru", featured: true, views: 1980, content: "<p>Bu yazı için içerik henüz eklenmemiştir.</p>" },
    { id: 6, title: "Honda'nın Macera Ruhu: Yeni NX500 Türkiye'de", summary: "Honda, efsanevi 'NX' ismini geri döndürerek popüler CB500X modelinin yerini alan yeni NX500'ü tanıttı. Daha hafif jantları ve macera odaklı tasarımıyla dikkat çeken model, sınıfında iddialı.", image: "images/blog/honda-nx500.jpg", authorAvatar: "images/avatars/ayse-yilmaz.jpg", authorBio: "Şehir içi sürüş ve başlangıç seviyesi motosikletler üzerine uzmanlaşmış bir yazar.", link: "blog-detail.html?id=6", category: "Adventure", date: "2025-08-28", author: "Ayşe Yılmaz", featured: false, views: 1543, content: "<p>Bu yazı için içerik henüz eklenmemiştir.</p>" },
    { id: 7, title: "Teknolojide Yeni Çağ: Y-AMT Şanzıman Nedir?", summary: "Yamaha, 2025 TRACER 9 GT+ modeliyle birlikte sunduğu yeni Y-AMT (Yamaha Automated Manual Transmission) teknolojisi ile vitesli motosiklet kullanımını yeniden şekillendiriyor. Artık debriyajsız vites değiştirmek mümkün!", image: "images/blog/yamaha-yamt.jpg", authorAvatar: "images/avatars/motoruh.jpg", authorBio: "Motosiklet dünyasındaki en son haberleri ve gelişmeleri takip eden tutkulu bir ekip.", link: "blog-detail.html?id=7", category: "Teknoloji", date: "2025-08-25", author: "Tekno Motor", featured: true, views: 2310, content: "<p>Bu yazı için içerik henüz eklenmemiştir.</p>" },
    { id: 1, title: "2024 Yılının En İyi Elektrikli Motosikletleri", summary: "Elektrikli motosikletler hızla yükseliyor. Bu yazımızda, 2024 yılının en dikkat çekici elektrikli modellerini inceliyoruz...", image: "images/blog/electric-moto.jpg", authorAvatar: "images/avatars/motoruh.jpg", authorBio: "Motosiklet dünyasındaki en son haberleri ve gelişmeleri takip eden tutkulu bir ekip.", link: "blog-detail.html?id=1", category: "Elektrikli", date: "2024-09-02", author: "MotoRuh Ekibi", featured: true, views: 1850, content: "<p>Bu yazı için içerik henüz eklenmemiştir.</p>" },
    { id: 2, title: "Motokros Dünyasında Yeni Trendler: 2024 Sezonu", summary: "Motokros dünyası yeni modeller ve teknolojilerle dolu. Bu sezona damga vuran trendleri keşfedin.", image: "images/blog/motocross-trend.jpg", authorAvatar: "images/avatars/can-duru.jpg", authorBio: "Uzun yol tecrübelerini ve motosiklet testlerini okuyucularıyla paylaşan deneyimli bir sürücü.", link: "blog-detail.html?id=2", category: "Motokros", date: "2024-08-28", author: "Ali Can", featured: false, views: 980, content: "<p>Bu yazı için içerik henüz eklenmemiştir.</p>" },
    { id: 3, title: "Şehir İçi Kullanım İçin En İyi Scooter Modelleri", summary: "Şehir içinde pratik, ekonomik ve konforlu sürüş arayanlar için en iyi scooter tavsiyelerimiz.", image: "images/blog/scooter-city.jpg", authorAvatar: "images/avatars/ayse-yilmaz.jpg", authorBio: "Şehir içi sürüş ve başlangıç seviyesi motosikletler üzerine uzmanlaşmış bir yazar.", link: "blog-detail.html?id=3", category: "Scooter", date: "2024-08-20", author: "Ayşe Yılmaz", featured: true, views: 2640, content: "<p>Bu yazı için içerik henüz eklenmemiştir.</p>" }
];

export const videos = [
    { id: 1, title: "2024 Motosiklet Sezonu Başlangıcı", category: "Etkinlikler", thumbnail: "images/video-thumb-1.jpg", preview: "videos/preview-1.mp4", src: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: 2, title: "En İyi 10 Naked Motosiklet", category: "İncelemeler", thumbnail: "images/video-thumb-2.jpg", preview: "videos/preview-2.mp4", src: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: 3, title: "Şehir İçi Motosiklet Kullanımı İpuçları", category: "Rehberler", thumbnail: "images/video-thumb-3.jpg", preview: "videos/preview-3.mp4", src: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: 4, title: "Doğa Yollarında Enduro Keyfi", category: "Sürüşler", thumbnail: "images/video-thumb-4.jpg", preview: "videos/preview-4.mp4", src: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: 5, title: "Motosiklet Bakımında Bilmeniz Gerekenler", category: "Bakım", thumbnail: "images/video-thumb-5.jpg", preview: "videos/preview-5.mp4", src: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: 6, title: "Geleceğin Elektrikli Motosikletleri", category: "Teknoloji", thumbnail: "images/video-thumb-6.jpg", preview: "videos/preview-6.mp4", src: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: 7, title: "Yamaha MT-07 Test Sürüşü", category: "İncelemeler", thumbnail: "images/video-thumb-7.jpg", preview: "videos/preview-7.mp4", src: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { id: 8, title: "KTM Macera Motosikletleri", category: "Sürüşler", thumbnail: "images/video-thumb-8.jpg", preview: "videos/preview-8.mp4", src: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
];