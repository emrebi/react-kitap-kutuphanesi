import React from 'react';
import { X, Save } from 'lucide-react';
import { OkumaDurumlari } from '../Interfaces/kitap.interface';

function KitapFormu({ formData, setFormData, onSubmit, onCancel, duzenlemeModu }) {
  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="bg-white/90 backdrop-blur rounded-2xl shadow-2xl p-8 mb-12 border-2 border-amber-200 animate-in fade-in duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif font-bold text-amber-900">
          {duzenlemeModu ? '📚 Kitap Bilgilerini Güncelle' : '➕ Yeni Kitap Ekle'}
        </h2>
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700 transition-colors"
          aria-label="Formu kapat"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label 
              htmlFor="baslik"
              className="block text-sm font-semibold text-amber-900 mb-2 uppercase tracking-wide"
            >
              Kitap Başlığı *
            </label>
            <input
              id="baslik"
              type="text"
              required
              value={formData.baslik}
              onChange={(e) => handleInputChange('baslik', e.target.value)}
              placeholder="Örn: Sefiller"
              className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white/50"
            />
          </div>

          <div>
            <label 
              htmlFor="yazar"
              className="block text-sm font-semibold text-amber-900 mb-2 uppercase tracking-wide"
            >
              Yazar *
            </label>
            <input
              id="yazar"
              type="text"
              required
              value={formData.yazar}
              onChange={(e) => handleInputChange('yazar', e.target.value)}
              placeholder="Örn: Victor Hugo"
              className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white/50"
            />
          </div>

          <div>
            <label 
              htmlFor="sayfaSayisi"
              className="block text-sm font-semibold text-amber-900 mb-2 uppercase tracking-wide"
            >
              Sayfa Sayısı *
            </label>
            <input
              id="sayfaSayisi"
              type="number"
              required
              min="1"
              value={formData.sayfaSayisi}
              onChange={(e) => handleInputChange('sayfaSayisi', e.target.value)}
              placeholder="Örn: 485"
              className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white/50"
            />
          </div>

          <div>
            <label 
              htmlFor="durum"
              className="block text-sm font-semibold text-amber-900 mb-2 uppercase tracking-wide"
            >
              Okuma Durumu *
            </label>
            <select
              id="durum"
              value={formData.durum}
              onChange={(e) => handleInputChange('durum', e.target.value)}
              className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white/50"
            >
              <option value={OkumaDurumlari.OKUNMADI}>{OkumaDurumlari.OKUNMADI}</option>
              <option value={OkumaDurumlari.OKUNUYOR}>{OkumaDurumlari.OKUNUYOR}</option>
              <option value={OkumaDurumlari.OKUNDU}>{OkumaDurumlari.OKUNDU}</option>
            </select>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            <Save className="w-5 h-5" />
            {duzenlemeModu ? 'Güncelle' : 'Ekle'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            İptal
          </button>
        </div>
      </form>
    </div>
  );
}

export default KitapFormu;
