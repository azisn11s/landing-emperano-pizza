import React from 'react';

const Franchise = () => {
  return (
    <section className="py-24 px-6">
      <div className="container mx-auto max-w-5xl bg-accent rounded-3xl p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left text-white">
            <h2 className="font-display text-5xl md:text-6xl mb-4 leading-tight">
              MAU JADI BAGIAN<br/>DARI KELUARGA KAMI?
            </h2>
            <p className="text-lg opacity-90 max-w-md">
              Buka peluang usahamu sendiri dengan kemitraan Emperano Pizza. Murah, Mudah, Menguntungkan!
            </p>
          </div>
          <button className="bg-white text-accent px-10 py-5 rounded-2xl font-display text-3xl shadow-xl hover:scale-105 transition transform">
            GABUNG KEMITRAAN
          </button>
        </div>
      </div>
    </section>
  );
};

export default Franchise;