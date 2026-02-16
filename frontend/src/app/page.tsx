"use client";
import { useState } from "react";
import Image from "next/image"; // هادي ميزة في Next.js كتحسن جودة الصور أوتوماتيكياً

export default function PublicVsSrcTest() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">
        Public vs Src: The Professional Link
      </h1>

      {/* هنا كنعيطو للتصويرة اللي حطيتي في public */}
      <div className={isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90 transition-all duration-500'}>
        <div className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white mb-6">
          {/* رد البال: كنكتبو السمية ديال التصويرة نيشان بلا ما نكتبو كلمة public */}
          <img
            src="/hero.jpg"
            alt="My Asset from Public"
            className="object-cover w-full h-full" />
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-slate-500 max-w-sm">
          The image above is stored in <code className="bg-slate-200 px-1 rounded">public/</code>,
          but the logic to hide/show it is in <code className="bg-slate-200 px-1 rounded">src/app/page.tsx</code>.
        </p>

        <button
          onClick={() => setIsVisible(!isVisible)}
          className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors shadow-lg"
        >
          {isVisible ? "Hide Asset" : "Show Asset"}
        </button>
      </div>
    </div>
  );
}