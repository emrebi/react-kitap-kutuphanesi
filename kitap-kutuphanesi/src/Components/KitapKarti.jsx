import React from 'react';
import { Trash2, Edit2 } from 'lucide-react';
import { durumRengi } from '../Interfaces/kitap.interface';

function KitapKarti({ kitap, onDuzenle, onSil, index }) {
  return (
    <div
      className="bg-white/90 backdrop-blur rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-amber-100 hover:border-amber-300 hover:-translate-y-2 group"
      style={{
        animationDelay: `${index * 100}ms`,
        animation: 'fadeIn 0.5s ease-out forwards'
      }}
    >
      <div className="h-3 bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600"></div>
      
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-serif font-bold text-amber-900 mb-2 line-clamp-2 group-hover:text-orange-700 transition-colors">
            {kitap.baslik}
          </h3>
          <p className="text-amber-700 font-medium">
            ✍️ {kitap.yazar}
          </p>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">📖 Sayfa Sayısı:</span>
            <span className="font-bold text-amber-900">{kitap.sayfaSayisi}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600 text-sm">Durum:</span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${durumRengi(kitap.durum)}`}>
              {kitap.durum}
            </span>
          </div>
        </div>

        <div className="flex gap-2 pt-4 border-t-2 border-amber-100">
          <button
            onClick={() => onDuzenle(kitap)}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
            aria-label={`${kitap.baslik} kitabını düzenle`}
          >
            <Edit2 className="w-4 h-4" />
            Düzenle
          </button>
          <button
            onClick={() => onSil(kitap.id)}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
            aria-label={`${kitap.baslik} kitabını sil`}
          >
            <Trash2 className="w-4 h-4" />
            Sil
          </button>
        </div>
      </div>
    </div>
  );
}

export default KitapKarti;
