"use client";
import { useState } from "react";

type Post = { id: number; nama: string; lokasi: string; waktu: string; isi: string; emoji: string; suka: number; komentar: number; liked: boolean };

export default function Home() {
  const [teks, setTeks] = useState("");
  const [posts, setPosts] = useState<Post[]>([
    { id: 1, nama: "Siti Nurfadilah", lokasi: "Banda Aceh", waktu: "12 menit lalu", isi: "Dijual: Kopi Gayo Arabica Premium 250gr 🌿 Kopi segar langsung dari pegunungan Gayo. Harga: Rp65.000", emoji: "☕", suka: 128, komentar: 24, liked: false },
    { id: 2, nama: "Muhammad Rizki", lokasi: "Aceh Besar", waktu: "1 jam lalu", isi: "Jual: Pisau Rencong Tradisional Aceh — Handmade. Harga: Rp350.000", emoji: "🗡️", suka: 96, komentar: 11, liked: false },
  ]);

  function posting() {
    if (!teks.trim()) return;
    setPosts([{ id: Date.now(), nama: "Kamu (Azhar)", lokasi: "Blangpidie", waktu: "Baru saja", isi: teks, emoji: "📦", suka: 0, komentar: 0, liked: false }, ...posts]);
    setTeks("");
    alert("Posting berhasil bro! 🔥");
  }

  function toggleSuka(id: number) {
    setPosts(posts.map(p => p.id === id ? { ...p, liked: !p.liked, suka: p.liked ? p.suka - 1 : p.suka + 1 } : p));
  }

  return (
    <main className="min-h-screen bg-[#121212] text-white max-w-[480px] mx-auto pb-24">
      <header className="flex justify-between items-center p-4 bg-[#1a1a1a] sticky top-0 z-10">
        <div className="flex items-center gap-2"><div className="bg-white text-black font-black px-1 rounded py-1 text-sm">GEU</div><div className="leading-none"><h1 className="font-black text-lg">LAPAK GEU TANYOE</h1><p className="text-[11px] font-bold">WEB APP</p></div></div>
        <div className="flex gap-4 text-2xl"><span>🔍</span><span>🔔</span><span>👤</span></div>
      </header>

      <div className="p-3"><div className="bg-[#2a2a2a] rounded-full px-4 py-3 text-gray-400 flex gap-2">🔍 Cari produk, diskusi, atau komunitas...</div></div>

      <div className="mx-3 bg-[#1e1e1e] border border-[#333] rounded-xl p-4">
        <h2 className="font-bold text-lg">Buat Postingan</h2>
        <div className="flex items-center gap-3 mt-3">
          <div className="w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center shrink-0">👤</div>
          <input value={teks} onChange={(e) => setTeks(e.target.value)} placeholder="Apa yang kamu pikirkan? Cth: Jual iPhone..." className="flex-1 bg-[#2a2a2a] rounded-full px-4 py-2 outline-none text-sm" />
          <button onClick={posting} className="bg-teal-500 px-6 py-2 rounded-full font-bold">Posting</button>
        </div>
      </div>

      <div className="p-3"><p className="text-gray-400 text-sm">Total Postingan: {posts.length} • Coba pencet Suka & Posting bro!</p></div>

      {posts.map((p) => (
        <div key={p.id}>
          <div className="mx-3 bg-[#1e1e1e] border border-[#333] rounded-xl p-4 mb-3">
            <div className="flex gap-3"><div className="w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center">👤</div><div className="flex-1"><p className="font-bold">{p.nama}</p><p className="text-xs text-gray-400">{p.lokasi} • {p.waktu}</p></div><span>•••</span></div>
            <div className="flex gap-3 mt-3"><p className="flex-1 text-sm leading-relaxed">{p.isi}</p><div className="w-20 h-24 bg-gray-700 rounded-lg flex items-center justify-center text-4xl shrink-0">{p.emoji}</div></div>
            <div className="flex justify-between text-sm mt-3 text-gray-300"><span>♡ {p.suka} &nbsp; 💬 {p.komentar}</span><span>👁️ 1.234 views</span></div>
          </div>
          <div className="flex gap-2 mx-3 mb-4">
            <button onClick={() => toggleSuka(p.id)} className={`flex-1 py-2 rounded-xl font-bold ${p.liked ? "bg-red-500" : "bg-[#2a2a2a]"}`}>{p.liked ? "❤️ Disukai" : "♡ Suka"}</button>
            <button onClick={() => alert("Fitur komentar bentar lagi bro!")} className="flex-1 bg-[#2a2a2a] py-2 rounded-xl">💬 Komentar</button>
            <button onClick={() => alert("Link disalin bro!")} className="flex-1 bg-[#2a2a2a] py-2 rounded-xl">↗ Bagikan</button>
          </div>
        </div>
      ))}

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-[#1a1a1a] border-t border-[#333] flex justify-around py-3 text-xs">
        <span className="text-teal-400 font-bold text-center">🏠<br/>Home</span><span className="text-gray-400 text-center">👥<br/>Teman</span><span className="text-gray-400 text-center">💬<br/>Chat</span><span className="text-gray-400 text-center">🔔<br/>Notifikasi</span><span className="text-gray-400 text-center">👤<br/>Profil</span>
      </nav>
    </main>
  );
}