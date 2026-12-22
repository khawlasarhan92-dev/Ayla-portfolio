'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function ProjectPage({ name, subtitle, about, features, shots, github, backend }) {
  const [selected, setSelected] = useState(null);
  return (
    <div className="w-full min-h-screen px-[5%] md:px-[12%] py-12 bg-gradient-to-br from-[#FDFCF8] to-[#E8F3E8] text-slate-800">
      <div className="max-w-6xl mx-auto mb-12 flex flex-wrap items-center justify-between gap-4 border-b pb-8">
        <div>
          <h1 className="text-4xl md:text-6xl font-black text-[#1A3C34]">{name}<span className="text-emerald-500">.</span></h1>
          <p className="text-emerald-700 font-bold tracking-widest text-xs uppercase">{subtitle}</p>
        </div>
        <Link href="/#work" className="px-6 py-2 bg-white border rounded-full font-bold">← Back to Work</Link>
      </div>
      <p className="max-w-4xl mx-auto text-center text-lg text-slate-600 mb-12">{about}</p>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 mb-16">
        {features.map(([title, text]) => (
          <div key={title} className="bg-white p-8 rounded-[2rem] border border-emerald-100">
            <h3 className="text-xl font-bold text-[#1A3C34] mb-2">{title}</h3>
            <p className="text-slate-600">{text}</p>
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {shots.map(([src, alt]) => (
          <button key={src} onClick={() => setSelected(src)} className="rounded-[2rem] overflow-hidden shadow-lg bg-[#1A3C34] text-left">
            <Image src={src} alt={alt} width={1280} height={720} className="w-full h-auto" />
            <p className="p-4 text-sm font-bold text-white">{alt}</p>
          </button>
        ))}
      </div>
      {github && <p className="text-center mt-12"><a href={github} target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-[#1A3C34] text-white rounded-2xl font-bold">View on GitHub</a></p>}
      {backend && <p className="text-center mt-8"><a href={backend} target="_blank" rel="noopener noreferrer" className="underline font-bold">Laravel Backend Repository</a></p>}
      {selected && (
        <div onClick={() => setSelected(null)} className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <Image src={selected} alt="Screenshot" width={1280} height={720} className="max-w-full max-h-full w-auto h-auto" />
        </div>
      )}
    </div>
  );
}
