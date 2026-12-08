export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212] text-white max-w-[480px] mx-auto pb-24">
      {/* HEADER */}
      <header className="flex justify-between items-center p-4 bg-[#1a1a1a] sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-white text-black font-black px-1 rounded text-sm leading-none py-1">GEU</div>
          <div className="leading-none">
            <h1 className="font-black text-lg">LAPAK GEU TANYOE</h1>
            <p className="text-[11px] font-bold">WEB APP</p>
          </div>
        </div>
        <div className="flex gap-4 text-2xl"><span>🔍</span><span>🔔</span><span className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center text-sm">👤</span></div>
      </header>

      {/* SEARCH */}
      <div className="p-3">
        <div className="bg-[#2a2a2a] rounded-full px-4 py-3 text-gray-400 flex gap-2">🔍 Cari produk, diskusi, atau komunitas...</div>
      </div>

      {/* BUAT POSTINGAN */}
      <div className="mx-3 bg-[#1e1e1e] border border-[#333] rounded-xl p-4">
        <h2 className="font-bold text-lg">Buat Postingan</h2>
        <div className="flex items-center gap-3 mt-3">
          <div className="w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center">👤</div>
          <p className="text-gray-300 flex-1">Apa yang kamu pikirkan?</p>
          <button className="bg-teal-500 px-8 py-2 rounded-full font-bold">Posting</button>
        </div>
      </div>

      {/* UPLOAD + ADS */}
      <div className="flex gap-3 p-3">
        <div className="flex-1 bg-[#1e1e1e] border border-[#333] rounded-xl p-3 flex items-center gap-2 text-sm">📤 Upload Gambar</div>
        <div className="flex-1 bg-[#1e1e1e] border border-[#333] rounded-xl p-3">
          <p className="text-[10px] text-gray-400 flex justify-between"><span>Sponsored • UMKM Aceh</span><span>Sponsored</span></p>
          <p className="text-xs mt-1 font-bold">Promo Ads: Tenun Songket Aceh — 15% OFF</p>
          <button className="text-[10px] border px-2 py-1 rounded mt-1 float-right">Pelajari</button>
        </div>
      </div>

      {/* POST 1 */}
      <div className="mx-3 bg-[#1e1e1e] border border-[#333] rounded-xl p-4 mb-3">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-300 flex items-center justify-center">🧕</div>
          <div className="flex-1"><p className="font-bold">Siti Nurfadilah</p><p className="text-xs text-gray-400">Banda Aceh • 12 menit lalu</p></div>
          <span>•••</span>
        </div>
        <div className="flex gap-3 mt-3">
          <p className="flex-1 text-sm leading-relaxed"><b>Dijual: Kopi Gayo Arabica Premium 250gr 🌿</b><br/>Kopi segar langsung dari pegunungan Gayo, rasa floral & dark chocolate. Stok terbatas, COD area Banda Aceh. Harga: Rp65.000</p>
          <div className="w-28 h-32 bg-amber-900 rounded-lg flex items-center justify-center text-4xl shrink-0">☕</div>
        </div>
        <div className="flex justify-between text-sm mt-3 text-gray-300"><span>♡ 128 &nbsp; 💬 24 &nbsp; ↗ 8</span><span>👁️ 1.234 views</span></div>
      </div>
      <div className="flex gap-2 mx-3 mb-4">
        <button className="flex-1 bg-[#2a2a2a] py-2 rounded-xl">♡ Suka</button>
        <button className="flex-1 bg-[#2a2a2a] py-2 rounded-xl">💬 Komentar</button>
        <button className="flex-1 bg-[#2a2a2a] py-2 rounded-xl">↗ Bagikan</button>
      </div>

      {/* POST 2 */}
      <div className="mx-3 bg-[#1e1e1e] border border-[#333] rounded-xl p-4 mb-3">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center">👤</div>
          <div className="flex-1"><p className="font-bold">Muhammad Rizki</p><p className="text-xs text-gray-400">1 jam lalu • Aceh Besar</p></div>
          <span>•••</span>
        </div>
        <div className="flex gap-3 mt-3">
          <p className="flex-1 text-sm leading-relaxed"><b>Jual: Pisau Rencong Tradisional Aceh — Handmade</b><br/>Bahan baja tempa, gagang kayu meurun, koleksi craftsmanship lokal. Minat DM. Harga: Rp350.000</p>
          <div className="w-28 h-32 bg-gray-700 rounded-lg flex items-center justify-center text-4xl shrink-0">🗡️</div>
        </div>
        <div className="flex justify-between text-sm mt-3 text-gray-300"><span>♡ 96 &nbsp; 💬 11 &nbsp; ↗ 3</span><span>👁️ 1.234 views</span></div>
      </div>
      <div className="flex gap-2 mx-3">
        <button className="flex-1 bg-[#2a2a2a] py-2 rounded-xl">♡ Suka</button>
        <button className="flex-1 bg-[#2a2a2a] py-2 rounded-xl">💬 Komentar</button>
        <button className="flex-1 bg-[#2a2a2a] py-2 rounded-xl">↗ Bagikan</button>
      </div>

      {/* BOTTOM NAV */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-[#1a1a1a] border-t border-[#333] flex justify-around py-3 text-xs">
        <span className="text-teal-400 font-bold text-center">🏠<br/>Home</span>
        <span className="text-gray-400 text-center">👥<br/>Teman</span>
        <span className="text-gray-400 text-center">💬<br/>Chat</span>
        <span className="text-gray-400 text-center">🔔<br/>Notifikasi</span>
        <span className="text-gray-400 text-center">👤<br/>Profil</span>
      </nav>
    </main>
  );
}