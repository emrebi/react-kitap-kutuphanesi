# 📚 Kitap Kütüphanesi - ReactJS CRUD Uygulaması

Modern, modüler ve görsel olarak çekici bir kitap yönetim uygulaması. ReactJS ve Tailwind CSS kullanılarak profesyonel yazılım mimarisi ile geliştirilmiştir.

![Kitap Kütüphanesi](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.0-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-green)
![Modular](https://img.shields.io/badge/architecture-modular-blue)

## 🏗️ Proje Yapısı ve Mimari

Bu doküman, Kitap Kütüphanesi projesinin modüler mimarisini detaylı olarak açıklar.

### 📂 Klasör Yapısı

```
kitap-kutuphanesi/
│
├── 📁 public/                      # Statik dosyalar
│   └── index.html                  # Ana HTML şablonu
│
├── 📁 src/                         # Kaynak kodlar
│   │
│   ├── 📁 Components/              # UI Bileşenleri
│   │   ├── Header.jsx              # Sayfa başlığı bileşeni
│   │   ├── Istatistikler.jsx       # İstatistik kartları
│   │   ├── KitapFormu.jsx          # Ekleme/düzenleme formu
│   │   ├── KitapKarti.jsx          # Tek kitap kartı
│   │   ├── KitapListesi.jsx        # Kitap listesi container
│   │   └── index.js                # Barrel export dosyası
│   │
│   ├── 📁 Pages/                   # Sayfa Bileşenleri
│   │   └── KitapKutuphanesi.jsx    # Ana sayfa (state management)
│   │
│   ├── 📁 Interfaces/              # Veri Yapıları ve Sabitler
│   │   └── kitap.interface.js      # Kitap modeli, constants, helpers
│   │
│   ├── App.js                      # Ana uygulama (routing container)
│   ├── index.js                    # React DOM render
│   └── index.css                   # Global stiller (Tailwind imports)
│
├── .gitignore                      # Git ignore kuralları
├── package.json                    # Proje bağımlılıkları
├── tailwind.config.js              # Tailwind yapılandırması
├── postcss.config.js               # PostCSS yapılandırması
└── README.md                       # Proje dokümantasyonu
```

### 🔍 Klasörlerin Detaylı Açıklaması

#### 📁 Components/

**Amaç**: Tekrar kullanılabilir, bağımsız UI bileşenlerini barındırır.

**İlkeler**:
- Her bileşen tek bir görevi yerine getirir (Single Responsibility)
- Props ile dışarıdan veri alır, kendi state'i minimal
- Presentational components (sadece görüntü)

**Bileşenler**:

##### `Header.jsx`
- **Görev**: Uygulamanın başlığını ve toplam kitap sayısını gösterir
- **Props**: `toplamKitap` (number)
- **State**: Yok (stateless component)

##### `Istatistikler.jsx`
- **Görev**: Kitap istatistiklerini hesaplar ve gösterir
- **Props**: `kitaplar` (array)
- **State**: Yok
- **Alt Bileşen**: `IstatistikKarti` (internal)

##### `KitapFormu.jsx`
- **Görev**: Kitap ekleme/düzenleme formu
- **Props**: 
  - `formData` (object)
  - `setFormData` (function)
  - `onSubmit` (function)
  - `onCancel` (function)
  - `duzenlemeModu` (boolean)
- **State**: Yok (controlled component)

##### `KitapKarti.jsx`
- **Görev**: Tek bir kitabın kartını gösterir
- **Props**:
  - `kitap` (object)
  - `onDuzenle` (function)
  - `onSil` (function)
  - `index` (number, animasyon için)
- **State**: Yok

##### `KitapListesi.jsx`
- **Görev**: Kitap kartlarını listeler veya boş durum gösterir
- **Props**:
  - `kitaplar` (array)
  - `onDuzenle` (function)
  - `onSil` (function)
- **State**: Yok
- **Kompozisyon**: `KitapKarti` bileşenini kullanır

##### `index.js` (Barrel Export)
- **Görev**: Tüm bileşenleri tek bir yerden export eder
- **Avantaj**: Temiz import statements
```javascript
// Önceki yöntem:
import Header from './Components/Header';
import Istatistikler from './Components/Istatistikler';

// Barrel export ile:
import { Header, Istatistikler } from './Components';
```

---

#### 📁 Pages/

**Amaç**: Tam sayfa bileşenlerini ve business logic'i barındırır.

**İlkeler**:
- Container components (state yönetimi)
- CRUD operasyonlarını içerir
- Birden fazla Component'i birleştirir

##### `KitapKutuphanesi.jsx`
- **Görev**: Ana sayfa, tüm uygulamanın koordinasyonu
- **State**:
  - `kitaplar` - Kitap listesi
  - `formAcik` - Form görünürlüğü
  - `duzenlenenKitap` - Düzenlenen kitap
  - `formData` - Form verileri
- **İşlevler**:
  - `kitapEkle()` - Create/Update
  - `duzenlemeBaslat()` - Edit başlat
  - `kitapSil()` - Delete
  - `formuSifirla()` - Form reset
  - `yeniKitapFormunuAc()` - Form aç
- **Kullandığı Bileşenler**:
  - Header
  - Istatistikler
  - KitapFormu
  - KitapListesi

---

#### 📁 Interfaces/

**Amaç**: Veri yapıları, sabitler ve yardımcı fonksiyonları barındırır.

**İlkeler**:
- Type definitions (JSDoc ile)
- Constants
- Helper functions
- Business logic helpers

##### `kitap.interface.js`

**İçerik**:

1. **Type Definitions** (JSDoc):
```javascript
/**
 * @typedef {Object} Kitap
 * @property {number} id
 * @property {string} baslik
 * @property {string} yazar
 * @property {number} sayfaSayisi
 * @property {('Okunmadı'|'Okunuyor'|'Okundu')} durum
 */
```

2. **Constants**:
```javascript
export const OkumaDurumlari = {
  OKUNMADI: 'Okunmadı',
  OKUNUYOR: 'Okunuyor',
  OKUNDU: 'Okundu'
};
```

3. **Helper Functions**:
```javascript
export const durumRengi = (durum) => { ... }
```

4. **Initial Data**:
```javascript
export const ornekKitaplar = [ ... ]
export const bosFormData = { ... }
```

---

### 🔄 Veri Akışı (Data Flow)

```
┌─────────────────────────────────────────────────┐
│           KitapKutuphanesi (Page)              │
│                                                 │
│  State:                                         │
│  • kitaplar[]                                   │
│  • formAcik                                     │
│  • duzenlenenKitap                              │
│  • formData                                     │
│                                                 │
│  Functions:                                     │
│  • kitapEkle()                                  │
│  • duzenlemeBaslat()                            │
│  • kitapSil()                                   │
│  • formuSifirla()                               │
└────────────┬────────────────────────────────────┘
             │
             ├──► Header (toplamKitap={kitaplar.length})
             │
             ├──► Istatistikler (kitaplar={kitaplar})
             │
             ├──► KitapFormu (formData, setFormData, onSubmit, onCancel)
             │
             └──► KitapListesi (kitaplar, onDuzenle, onSil)
                       │
                       └──► KitapKarti (kitap, onDuzenle, onSil, index)
```

### 🎯 Tasarım Desenleri

#### 1. Container/Presentational Pattern
- **Container**: `KitapKutuphanesi` (Pages)
- **Presentational**: Tüm Components

#### 2. Composition Pattern
- `KitapListesi` içinde `KitapKarti`
- `Istatistikler` içinde `IstatistikKarti`

#### 3. Barrel Export Pattern
- `Components/index.js`
- Temiz import/export

#### 4. Single Responsibility Principle
- Her bileşen tek bir görevi yerine getirir
- Header sadece başlık gösterir
- KitapKarti sadece kart gösterir

### 🚀 Genişletme Senaryoları

#### Yeni Bileşen Eklemek

**Örnek: AramaKutusu bileşeni**

1. Dosya oluştur: `src/Components/AramaKutusu.jsx`
```jsx
function AramaKutusu({ onSearch }) {
  return (
    <input 
      onChange={(e) => onSearch(e.target.value)}
      placeholder="Kitap ara..."
    />
  );
}
export default AramaKutusu;
```

2. Barrel export'a ekle: `src/Components/index.js`
```javascript
export { default as AramaKutusu } from './AramaKutusu';
```

3. Sayfada kullan:
```jsx
import { AramaKutusu } from './Components';

function KitapKutuphanesi() {
  const handleSearch = (query) => { /* ... */ };
  
  return (
    <>
      <AramaKutusu onSearch={handleSearch} />
    </>
  );
}
```

#### Yeni Sayfa Eklemek

**Örnek: Ayarlar sayfası**

1. Dosya oluştur: `src/Pages/Ayarlar.jsx`
```jsx
function Ayarlar() {
  return <div>Ayarlar Sayfası</div>;
}
export default Ayarlar;
```

2. Router ekle (gelecekte):
```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<KitapKutuphanesi />} />
        <Route path="/ayarlar" element={<Ayarlar />} />
      </Routes>
    </BrowserRouter>
  );
}
```

#### Yeni Interface Eklemek

**Örnek: Kategori interface**

1. Dosya oluştur: `src/Interfaces/kategori.interface.js`
```javascript
export const Kategoriler = {
  ROMAN: 'Roman',
  BILIM_KURGU: 'Bilim Kurgu',
  TARIH: 'Tarih',
};

export const kategoriIkonu = (kategori) => {
  // ...
};
```

### 📋 Best Practices

#### ✅ Yapılması Gerekenler

1. **Bileşen Adlandırma**: PascalCase (`KitapKarti.jsx`)
2. **Dosya İsimleri**: Bileşen ismi ile aynı
3. **Props Destructuring**: `function Header({ toplamKitap })`
4. **JSDoc**: Tüm fonksiyonları belgele
5. **PropTypes**: (opsiyonel) Tip kontrolü ekle
6. **Accessibility**: ARIA labels kullan

#### ❌ Yapılmaması Gerekenler

1. **Bileşen içinde bileşen tanımlama**: Her bileşen ayrı dosyada
2. **Doğrudan DOM manipülasyonu**: React state kullan
3. **Props drilling**: Context API kullan (gerekirse)
4. **Büyük bileşenler**: Küçük parçalara böl

### 🔧 Kod Örnekleri

#### Component Template
```jsx
import React from 'react';

/**
 * Bileşen açıklaması
 * @param {Object} props
 * @param {type} props.propAdi - Prop açıklaması
 */
function BilesenAdi({ propAdi }) {
  return (
    <div>
      {/* JSX içeriği */}
    </div>
  );
}

export default BilesenAdi;
```

#### State Management Template
```jsx
const [veri, setVeri] = useState(initialValue);

const handleChange = (newValue) => {
  setVeri(newValue);
};
```

### 📈 Gelecek Mimari Geliştirmeleri

1. **Context API**: Global state yönetimi
2. **Custom Hooks**: `useKitaplar()`, `useForm()`
3. **React Router**: Multi-page navigation
4. **Redux/Zustand**: State management library
5. **TypeScript**: Type safety
6. **Testing**: Jest + React Testing Library
7. **Storybook**: Component documentation

---

Bu yapı, projenin büyümesi ve bakımının kolaylaşması için tasarlanmıştır.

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
