import React from 'react';
import { BookOpen } from 'lucide-react';

function Header({ toplamKitap }) {
  return (
    <div className="bg-gradient-to-r from-amber-900 via-orange-800 to-amber-900 text-amber-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <BookOpen className="w-12 h-12" strokeWidth={1.5} />
            <div>
              <h1 className="text-4xl font-serif font-bold tracking-wide">
                Kişisel Kütüphanem
              </h1>
              <p className="text-amber-200 mt-1 font-light">
                Okuduğum kitapları takip ediyorum
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-5xl font-serif font-bold">{toplamKitap}</div>
            <div className="text-sm text-amber-200 uppercase tracking-wider">
              Toplam Kitap
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
