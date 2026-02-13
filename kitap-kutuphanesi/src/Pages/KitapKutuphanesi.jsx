import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Header, Istatistikler, KitapFormu, KitapListesi } from '../Components';
import { ornekKitaplar, bosFormData } from '../Interfaces/kitap.interface';

function KitapKutuphanesi() {
  const [kitaplar, setKitaplar] = useState(ornekKitaplar);
  const [formAcik, setFormAcik] = useState(false);
  const [duzenlenenKitap, setDuzenlenenKitap] = useState(null);
  const [formData, setFormData] = useState(bosFormData);

  const kitapEkle = (e) => {
    e.preventDefault();
    
    if (duzenlenenKitap) {
      setKitaplar(kitaplar.map(k => 
        k.id === duzenlenenKitap.id 
          ? { ...formData, id: k.id, sayfaSayisi: parseInt(formData.sayfaSayisi) }
          : k
      ));
      setDuzenlenenKitap(null);
    } else {
      const yeniKitap = {
        id: Date.now(),
        ...formData,
        sayfaSayisi: parseInt(formData.sayfaSayisi)
      };
      setKitaplar([...kitaplar, yeniKitap]);
    }
    
    formuSifirla();
  };

  const duzenlemeBaslat = (kitap) => {
    setDuzenlenenKitap(kitap);
    setFormData({
      baslik: kitap.baslik,
      yazar: kitap.yazar,
      sayfaSayisi: kitap.sayfaSayisi.toString(),
      durum: kitap.durum
    });
    setFormAcik(true);
  };

  const kitapSil = (id) => {
    if (window.confirm('Bu kitabı silmek istediğinizden emin misiniz?')) {
      setKitaplar(kitaplar.filter(k => k.id !== id));
    }
  };

  const formuSifirla = () => {
    setFormData(bosFormData);
    setFormAcik(false);
    setDuzenlenenKitap(null);
  };

  const yeniKitapFormunuAc = () => {
    if (!formAcik) {
      setFormAcik(true);
      setDuzenlenenKitap(null);
      setFormData(bosFormData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <Header toplamKitap={kitaplar.length} />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <Istatistikler kitaplar={kitaplar} />

        <div className="mb-8">
          <button
            onClick={yeniKitapFormunuAc}
            className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-3 text-lg"
          >
            <Plus className="w-6 h-6" />
            Yeni Kitap Ekle
          </button>
        </div>

        {formAcik && (
          <KitapFormu
            formData={formData}
            setFormData={setFormData}
            onSubmit={kitapEkle}
            onCancel={formuSifirla}
            duzenlemeModu={!!duzenlenenKitap}
          />
        )}

        <KitapListesi
          kitaplar={kitaplar}
          onDuzenle={duzenlemeBaslat}
          onSil={kitapSil}
        />

        <div className="mt-16 text-center text-amber-800/60 font-serif">
          <p>📚 Okumak, düşünmek demektir. Her kitap yeni bir dünya! 🌟</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

export default KitapKutuphanesi;
