import React from 'react';
import { BookOpen } from 'lucide-react';
import KitapKarti from './KitapKarti';

function KitapListesi({ kitaplar, onDuzenle, onSil }) {
  return (
    <>
      <div className="mb-8">
        <h2 className="text-3xl font-serif font-bold text-amber-900 mb-6 flex items-center gap-3">
          <BookOpen className="w-8 h-8" />
          Kitap Koleksiyonum
        </h2>
      </div>

      {kitaplar.length === 0 ? (
        <div className="bg-white/80 backdrop-blur rounded-2xl p-16 text-center shadow-lg border-2 border-dashed border-amber-300">
          <BookOpen className="w-20 h-20 text-amber-300 mx-auto mb-4" />
          <p className="text-2xl text-gray-500 font-serif">Henüz kitap eklemediniz</p>
          <p className="text-gray-400 mt-2">İlk kitabınızı ekleyerek başlayın!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kitaplar.map((kitap, index) => (
            <KitapKarti
              key={kitap.id}
              kitap={kitap}
              onDuzenle={onDuzenle}
              onSil={onSil}
              index={index}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default KitapListesi;
