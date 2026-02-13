# 📚 Kitap Kütüphanesi - ReactJS CRUD Uygulaması

Modern, modüler ve görsel olarak çekici bir kitap yönetim uygulaması. ReactJS ve Tailwind CSS kullanılarak profesyonel yazılım mimarisi ile geliştirilmiştir.

![Kitap Kütüphanesi](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.0-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-green)
![Modular](https://img.shields.io/badge/architecture-modular-blue)

## 🎯 Proje Hakkında

Bu proje, Web Geliştirme - JavaScript eğitim programı kapsamında geliştirilmiş profesyonel bir CRUD (Create, Read, Update, Delete) uygulamasıdır. **Modüler bileşen mimarisi** ile geliştirilmiş olup, kullanıcıların kişisel kitap koleksiyonlarını yönetmelerine olanak tanır.

## ✨ Özellikler

### CRUD İşlemleri
- ✅ **Ekleme (Create)**: Yeni kitap ekleme
- ✅ **Listeleme (Read)**: Tüm kitapları görüntüleme
- ✅ **Güncelleme (Update)**: Kitap bilgilerini düzenleme
- ✅ **Silme (Delete)**: Kitapları koleksiyondan kaldırma

### Mimari Özellikler
- 🏗️ **Modüler Yapı**: Components, Pages, Interfaces ayrımı
- 🎨 **Reusable Components**: Tekrar kullanılabilir bileşenler
- 📦 **Barrel Exports**: Temiz import/export yapısı
- 📝 **JSDoc Dokümantasyonu**: Tüm fonksiyonlar belgelenmiş
- 🎯 **Separation of Concerns**: İş mantığı ve UI ayrımı

### Ek Özellikler
- 📊 İstatistik kartları (Okunan, Okunuyor, Bekleyen)
- 🎨 Vintage kütüphane estetiği ile modern tasarım
- 📱 Responsive tasarım (mobil uyumlu)
- ✨ Smooth animasyonlar ve hover efektleri
- 🎯 Durum bazlı renklendirme
- 🔍 Kullanıcı dostu arayüz
- ♿ Accessibility (ARIA labels)

## 🛠️ Kullanılan Teknolojiler

- **ReactJS 18.2.0** - Frontend framework
- **Tailwind CSS 3.3.0** - Utility-first CSS
- **Lucide React** - Modern icon library
- **React Hooks** - useState ile state yönetimi
- **JSDoc** - Code documentation

## 📁 Proje Yapısı (Modüler Mimari)

```
kitap-kutuphanesi/
├── 📁 public/
│   └── index.html              # HTML şablonu
│
├── 📁 src/
│   ├── 📁 Components/          # Reusable UI Bileşenleri
│   │   ├── Header.jsx          # Sayfa başlığı
│   │   ├── Istatistikler.jsx   # İstatistik kartları
│   │   ├── KitapFormu.jsx      # Ekleme/düzenleme formu
│   │   ├── KitapKarti.jsx      # Tek kitap kartı
│   │   ├── KitapListesi.jsx    # Kitap listesi wrapper
│   │   └── index.js            # Barrel export
│   │
│   ├── 📁 Pages/               # Sayfa Bileşenleri
│   │   └── KitapKutuphanesi.jsx # Ana sayfa (state yönetimi)
│   │
│   ├── 📁 Interfaces/          # Veri Yapıları ve Yardımcılar
│   │   └── kitap.interface.js  # Kitap veri modeli, constants
│   │
│   ├── App.js                  # Ana uygulama (routing için hazır)
│   ├── index.js                # React DOM render
│   └── index.css               # Global stiller + Tailwind
│
├── .gitignore                  # Git ignore
├── package.json                # Bağımlılıklar
├── tailwind.config.js          # Tailwind yapılandırması
├── postcss.config.js           # PostCSS yapılandırması
└── README.md                   # Bu dosya
```

## 🏗️ Mimari Kararlar

### Components Klasörü
Her bileşen **single responsibility principle** ile tasarlanmıştır:
- `Header.jsx`: Sadece başlık gösterimi
- `Istatistikler.jsx`: Sadece istatistik hesaplama ve gösterimi
- `KitapFormu.jsx`: Sadece form UI ve validasyon
- `KitapKarti.jsx`: Sadece tek kitap kartı gösterimi
- `KitapListesi.jsx`: Kitap listesi kompozisyonu

### Pages Klasörü
- `KitapKutuphanesi.jsx`: Tüm state yönetimi ve CRUD mantığı burada
- İleride yeni sayfalar eklenebilir (Ayarlar, Profil, vs.)

### Interfaces Klasörü
- `kitap.interface.js`: Veri yapıları, constants, helper fonksiyonlar
- Type safety için JSDoc kullanımı
- Merkezi veri yönetimi

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v14 veya üzeri)
- npm veya yarn

### Kurulum Adımları

```bash
# 1. Projeyi indirin
# ZIP dosyasını çıkartın veya git clone yapın

# 2. Proje dizinine gidin
cd kitap-kutuphanesi

# 3. Bağımlılıkları yükleyin
npm install

# 4. Uygulamayı çalıştırın
npm start
```

Uygulama otomatik olarak [http://localhost:3000](http://localhost:3000) adresinde açılacaktır.

## 📦 Production Build

```bash
npm run build
```

Build dosyaları `build/` klasöründe oluşturulur ve deploy için hazırdır.

## 🌐 Netlify ile Deployment

### Yöntem 1: GitHub üzerinden (Önerilen)

```bash
# 1. GitHub'a yükleyin
git init
git add .
git commit -m "İlk commit: Kitap Kütüphanesi"
git remote add origin <your-github-repo>
git push -u origin main
```

2. [Netlify](https://netlify.com)'e giriş yapın
3. "Add new site" → "Import an existing project"
4. GitHub repo'nuzu seçin
5. Build ayarları:
   - Build command: `npm run build`
   - Publish directory: `build`
6. "Deploy site" butonuna tıklayın

## 💡 Kullanım Kılavuzu

### Kitap Eklemek
1. "Yeni Kitap Ekle" butonuna tıklayın
2. Kitap bilgilerini doldurun (başlık, yazar, sayfa sayısı, durum)
3. "Ekle" butonuna tıklayın

### Kitap Düzenlemek
1. Düzenlemek istediğiniz kitabın kartında "Düzenle" butonuna tıklayın
2. Bilgileri güncelleyin
3. "Güncelle" butonuna tıklayın

### Kitap Silmek
1. Silmek istediğiniz kitabın kartında "Sil" butonuna tıklayın
2. Onay dialogunu kabul edin

## 🎨 Bileşen Kullanımı (Geliştiriciler için)

### Header Bileşeni
```jsx
import { Header } from './Components';

<Header toplamKitap={10} />
```

### Istatistikler Bileşeni
```jsx
import { Istatistikler } from './Components';

<Istatistikler kitaplar={kitaplarDizisi} />
```

### KitapFormu Bileşeni
```jsx
import { KitapFormu } from './Components';

<KitapFormu
  formData={formData}
  setFormData={setFormData}
  onSubmit={handleSubmit}
  onCancel={handleCancel}
  duzenlemeModu={false}
/>
```

## 📊 Proje İstatistikleri

- Toplam Dosya: ~15
- Toplam Kod Satırı: ~600+
- Bileşen Sayısı: 6 (modüler)
- Sayfa Sayısı: 1 (genişletilebilir)
- CRUD İşlemleri: 4 (Ekle, Listele, Güncelle, Sil)

## 🔮 Gelecek Geliştirmeler

### Kısa Vade
- [ ] LocalStorage entegrasyonu (verilerin kalıcı olması)
- [ ] Arama ve filtreleme özellikleri
- [ ] Sıralama özellikleri (alfabetik, sayfa sayısı, vs.)

### Orta Vade
- [ ] Kategori/etiket sistemi
- [ ] Kitap kapağı ekleme (image upload)
- [ ] Okuma ilerlemesi takibi (%)
- [ ] Favorilere ekleme
- [ ] Dark mode

### Uzun Vade
- [ ] Backend entegrasyonu (REST API veya GraphQL)
- [ ] Kullanıcı girişi ve authentication
- [ ] Çoklu kullanıcı desteği
- [ ] Kitap paylaşım özellikleri
- [ ] Export/Import (CSV, JSON)
- [ ] React Router ile multi-page

## 🧪 Test (Gelecek)

```bash
npm test
```

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/YeniOzellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/YeniOzellik`)
5. Pull Request oluşturun

## 👨‍💻 Geliştirici

Web Geliştirme - JavaScript Eğitim Projesi

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🙏 Teşekkürler

Bu proje, modern web geliştirme pratikleri, modüler mimari ve ReactJS best practices öğrenmek amacıyla oluşturulmuştur.

---

⭐ Projeyi beğendiyseniz yıldız vermeyi unutmayın!

📧 Sorularınız için issue açabilirsiniz.
