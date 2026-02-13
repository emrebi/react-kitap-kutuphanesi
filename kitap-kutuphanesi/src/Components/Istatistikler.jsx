import React from 'react';

function IstatistikKarti({ sayi, baslik, renk }) {
  const renkSiniflari = {
    emerald: 'border-emerald-200 text-emerald-700 text-emerald-600',
    amber: 'border-amber-200 text-amber-700 text-amber-600',
    slate: 'border-slate-200 text-slate-700 text-slate-600'
  };

  const [borderRenk, baslikRenk, altBaslikRenk] = renkSiniflari[renk].split(' ');

  return (
    <div 
      className={`bg-white/80 backdrop-blur rounded-2xl p-6 shadow-lg border-2 ${borderRenk} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
    >
      <div className={`text-3xl font-serif font-bold ${baslikRenk}`}>
        {sayi}
      </div>
      <div className={`text-sm ${altBaslikRenk} mt-1 uppercase tracking-wide`}>
        {baslik}
      </div>
    </div>
  );
}

function Istatistikler({ kitaplar }) {
  const okunanlar = kitaplar.filter(k => k.durum === 'Okundu').length;
  const okunuyor = kitaplar.filter(k => k.durum === 'Okunuyor').length;
  const bekleyenler = kitaplar.filter(k => k.durum === 'Okunmadı').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <IstatistikKarti 
        sayi={okunanlar} 
        baslik="Okunan Kitaplar" 
        renk="emerald" 
      />
      <IstatistikKarti 
        sayi={okunuyor} 
        baslik="Şu An Okunanlar" 
        renk="amber" 
      />
      <IstatistikKarti 
        sayi={bekleyenler} 
        baslik="Bekleyenler" 
        renk="slate" 
      />
    </div>
  );
}

export default Istatistikler;
