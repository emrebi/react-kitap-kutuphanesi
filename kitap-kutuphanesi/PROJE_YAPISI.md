# 🏗️ Proje Yapısı ve Mimari

Bu doküman, Kitap Kütüphanesi projesinin modüler mimarisini detaylı olarak açıklar.

## 📂 Klasör Yapısı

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

## 🔍 Klasörlerin Detaylı Açıklaması

### 📁 Components/

**Amaç**: Tekrar kullanılabilir, bağımsız UI bileşenlerini barındırır.

**İlkeler**:
- Her bileşen tek bir görevi yerine getirir (Single Responsibility)
- Props ile dışarıdan veri alır, kendi state'i minimal
- Presentational components (sadece görüntü)

**Bileşenler**:

#### `Header.jsx`
- **Görev**: Uygulamanın başlığını ve toplam kitap sayısını gösterir
- **Props**: `toplamKitap` (number)
- **State**: Yok (stateless component)

#### `Istatistikler.jsx`
- **Görev**: Kitap istatistiklerini hesaplar ve gösterir
- **Props**: `kitaplar` (array)
- **State**: Yok
- **Alt Bileşen**: `IstatistikKarti` (internal)

#### `KitapFormu.jsx`
- **Görev**: Kitap ekleme/düzenleme formu
- **Props**: 
  - `formData` (object)
  - `setFormData` (function)
  - `onSubmit` (function)
  - `onCancel` (function)
  - `duzenlemeModu` (boolean)
- **State**: Yok (controlled component)

#### `KitapKarti.jsx`
- **Görev**: Tek bir kitabın kartını gösterir
- **Props**:
  - `kitap` (object)
  - `onDuzenle` (function)
  - `onSil` (function)
  - `index` (number, animasyon için)
- **State**: Yok

#### `KitapListesi.jsx`
- **Görev**: Kitap kartlarını listeler veya boş durum gösterir
- **Props**:
  - `kitaplar` (array)
  - `onDuzenle` (function)
  - `onSil` (function)
- **State**: Yok
- **Kompozisyon**: `KitapKarti` bileşenini kullanır

#### `index.js` (Barrel Export)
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

### 📁 Pages/

**Amaç**: Tam sayfa bileşenlerini ve business logic'i barındırır.

**İlkeler**:
- Container components (state yönetimi)
- CRUD operasyonlarını içerir
- Birden fazla Component'i birleştirir

#### `KitapKutuphanesi.jsx`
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

### 📁 Interfaces/

**Amaç**: Veri yapıları, sabitler ve yardımcı fonksiyonları barındırır.

**İlkeler**:
- Type definitions (JSDoc ile)
- Constants
- Helper functions
- Business logic helpers

#### `kitap.interface.js`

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

## 🔄 Veri Akışı (Data Flow)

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

## 🎯 Tasarım Desenleri

### 1. Container/Presentational Pattern
- **Container**: `KitapKutuphanesi` (Pages)
- **Presentational**: Tüm Components

### 2. Composition Pattern
- `KitapListesi` içinde `KitapKarti`
- `Istatistikler` içinde `IstatistikKarti`

### 3. Barrel Export Pattern
- `Components/index.js`
- Temiz import/export

### 4. Single Responsibility Principle
- Her bileşen tek bir görevi yerine getirir
- Header sadece başlık gösterir
- KitapKarti sadece kart gösterir

## 🚀 Genişletme Senaryoları

### Yeni Bileşen Eklemek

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

### Yeni Sayfa Eklemek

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

### Yeni Interface Eklemek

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

## 📋 Best Practices

### ✅ Yapılması Gerekenler

1. **Bileşen Adlandırma**: PascalCase (`KitapKarti.jsx`)
2. **Dosya İsimleri**: Bileşen ismi ile aynı
3. **Props Destructuring**: `function Header({ toplamKitap })`
4. **JSDoc**: Tüm fonksiyonları belgele
5. **PropTypes**: (opsiyonel) Tip kontrolü ekle
6. **Accessibility**: ARIA labels kullan

### ❌ Yapılmaması Gerekenler

1. **Bileşen içinde bileşen tanımlama**: Her bileşen ayrı dosyada
2. **Doğrudan DOM manipülasyonu**: React state kullan
3. **Props drilling**: Context API kullan (gerekirse)
4. **Büyük bileşenler**: Küçük parçalara böl

## 🔧 Kod Örnekleri

### Component Template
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

### State Management Template
```jsx
const [veri, setVeri] = useState(initialValue);

const handleChange = (newValue) => {
  setVeri(newValue);
};
```

## 📈 Gelecek Mimari Geliştirmeleri

1. **Context API**: Global state yönetimi
2. **Custom Hooks**: `useKitaplar()`, `useForm()`
3. **React Router**: Multi-page navigation
4. **Redux/Zustand**: State management library
5. **TypeScript**: Type safety
6. **Testing**: Jest + React Testing Library
7. **Storybook**: Component documentation

---

Bu yapı, projenin büyümesi ve bakımının kolaylaşması için tasarlanmıştır.
