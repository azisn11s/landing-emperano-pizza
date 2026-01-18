import React from 'react';

const Locations = () => {
  const locations = [
    {
      id: 1,
      name: "DAGO - BANDUNG",
      address: "Jl. Ir. H. Juanda No. 123, Bandung, Jawa Barat",
      hours: "BUKA 16:00 - 23:00",
      icon: "storefront",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Ir.+H.+Juanda+No.+123,+Bandung,+Jawa+Barat"
    },
    {
      id: 2,
      name: "KEMANG - JAKARTA",
      address: "Jl. Kemang Raya No. 45, Jakarta Selatan",
      hours: "BUKA 17:00 - 00:00",
      icon: "storefront",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Kemang+Raya+No.+45,+Jakarta+Selatan"
    },
    {
      id: 3,
      name: "ANTAPANI - BANDUNG",
      address: "Jl. Terusan Jakarta No. 88, Bandung",
      hours: "BUKA 16:00 - 23:00",
      icon: "storefront",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Terusan+Jakarta+No.+88,+Bandung"
    }
  ];

  return (
    <section className="relative bg-primary py-20 overflow-hidden" id="locations">
      <div className="absolute top-0 left-0 w-full h-10 bg-background-light dark:bg-background-dark ripped-bottom"></div>
      <div className="container mx-auto px-6 pt-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl text-white mb-4">OUR LOCATIONS</h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            Kami hadir lebih dekat dengan kamu! Temukan stall Emperano di pinggir jalan favoritmu di seluruh Bandung & Jakarta.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {locations.map(location => (
            <div key={location.id} className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 text-white hover:bg-white/20 transition">
              <span className="material-symbols-outlined text-4xl text-accent mb-4">{location.icon}</span>
              <h3 className="text-2xl font-display mb-2">{location.name}</h3>
              <p className="text-sm opacity-80 mb-4">{location.address}</p>
              <span className="inline-flex items-center text-accent font-bold">
                {location.hours} <span className="material-symbols-outlined ml-1 text-sm">schedule</span>
              </span>
              <div className="mt-4">
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition"
                >
                  LIHAT DI MAPS
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <button className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-accent hover:text-white transition shadow-xl">
            LIHAT SEMUA 25+ CABANG
          </button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-10 bg-background-light dark:bg-background-dark ripped-top"></div>
    </section>
  );
};

export default Locations;