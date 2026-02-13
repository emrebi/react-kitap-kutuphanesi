export const OkumaDurumlari = {
  OKUNMADI: 'Okunmadı',
  OKUNUYOR: 'Okunuyor',
  OKUNDU: 'Okundu'
};

export const durumRengi = (durum) => {
  switch(durum) {
    case OkumaDurumlari.OKUNDU:
      return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    case OkumaDurumlari.OKUNUYOR:
      return 'bg-amber-100 text-amber-800 border-amber-300';
    case OkumaDurumlari.OKUNMADI:
      return 'bg-slate-100 text-slate-600 border-slate-300';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

export const ornekKitaplar = [
  { 
    id: 1, 
    baslik: "Suç ve Ceza", 
    yazar: "Fyodor Dostoyevski", 
    sayfaSayisi: 671, 
    durum: OkumaDurumlari.OKUNDU 
  },
  { 
    id: 2, 
    baslik: "1984", 
    yazar: "George Orwell", 
    sayfaSayisi: 328, 
    durum: OkumaDurumlari.OKUNUYOR 
  },
  { 
    id: 3, 
    baslik: "Simyacı", 
    yazar: "Paulo Coelho", 
    sayfaSayisi: 208, 
    durum: OkumaDurumlari.OKUNMADI 
  },
];

export const bosFormData = {
  baslik: '',
  yazar: '',
  sayfaSayisi: '',
  durum: OkumaDurumlari.OKUNMADI
};
