import React from 'react';
import { Link } from 'react-router-dom';

const LocationsPage = () => {
  const locations = [
    {
      id: 1,
      name: "DAGO - BANDUNG",
      address: "Jl. Ir. H. Juanda No. 123, Bandung, Jawa Barat",
      hours: "BUKA 16:00 - 23:00",
      phone: "+62 812 3456 7891",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Ir.+H.+Juanda+No.+123,+Bandung,+Jawa+Barat"
    },
    {
      id: 2,
      name: "KEMANG - JAKARTA",
      address: "Jl. Kemang Raya No. 45, Jakarta Selatan",
      hours: "BUKA 17:00 - 00:00",
      phone: "+62 812 3456 7892",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Kemang+Raya+No.+45,+Jakarta+Selatan"
    },
    {
      id: 3,
      name: "ANTAPANI - BANDUNG",
      address: "Jl. Terusan Jakarta No. 88, Bandung",
      hours: "BUKA 16:00 - 23:00",
      phone: "+62 812 3456 7893",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Terusan+Jakarta+No.+88,+Bandung"
    },
    {
      id: 4,
      name: "THAMRIN - JAKARTA",
      address: "Jl. MH Thamrin No. 10, Jakarta Pusat",
      hours: "BUKA 16:00 - 24:00",
      phone: "+62 812 3456 7894",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+MH+Thamrin+No.+10,+Jakarta+Pusat"
    },
    {
      id: 5,
      name: "PECENONGAN - JAKARTA",
      address: "Jl. Pecenongan No. 55, Jakarta Pusat",
      hours: "BUKA 15:00 - 23:00",
      phone: "+62 812 3456 7895",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Pecenongan+No.+55,+Jakarta+Pusat"
    },
    {
      id: 6,
      name: "SUROYO - SURABAYA",
      address: "Jl. Suroyo No. 77, Surabaya",
      hours: "BUKA 17:00 - 23:00",
      phone: "+62 812 3456 7896",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+Suroyo+No.+77,+Surabaya"
    }
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-6 max-w-6xl">
        <h1 className="text-4xl md:text-5xl font-display text-primary dark:text-white mb-4 text-center">Lokasi Kami</h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Temukan stall Emperano Pizza di pinggir jalan favoritmu di seluruh Indonesia
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {locations.map(location => (
            <div key={location.id} className="bg-white dark:bg-zinc-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-zinc-700">
              <div className="flex items-start mb-4">
                <div className="text-accent text-2xl mr-3">📍</div>
                <h3 className="text-xl font-display text-primary dark:text-white">{location.name}</h3>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-start">
                  <span className="material-symbols-outlined text-sm text-accent mr-2 mt-1">location_on</span>
                  <p className="text-gray-600 dark:text-gray-300">{location.address}</p>
                </div>

                <div className="flex items-center">
                  <span className="material-symbols-outlined text-sm text-accent mr-2">schedule</span>
                  <p className="text-gray-600 dark:text-gray-300">{location.hours}</p>
                </div>

                <div className="flex items-center">
                  <span className="material-symbols-outlined text-sm text-accent mr-2">call</span>
                  <p className="text-gray-600 dark:text-gray-300">{location.phone}</p>
                </div>
              </div>

              <a
                href={location.mapUrl}
                className="block w-full bg-primary hover:bg-green-800 text-white text-center py-2 rounded-lg font-bold transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                LIHAT DI MAPS
              </a>
            </div>
          ))}
        </div>

        <div className="bg-accent rounded-2xl p-8 text-center text-white mb-12">
          <h2 className="text-2xl md:text-3xl font-display mb-4">KAMI SEDANG EKSPANSI!</h2>
          <p className="max-w-2xl mx-auto mb-6">
            Ingin menjadi bagian dari keluarga Emperano? Gabung menjadi mitra franchise kami!
          </p>
          <button className="bg-white text-accent px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition">
            INGIN JADI MITRA
          </button>
        </div>

        <div className="text-center">
          <Link
            to="/"
            className="inline-block bg-primary hover:bg-green-800 text-white px-8 py-3 rounded-full font-bold transition transform hover:scale-105"
          >
            KEMBALI KE BERANDA
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LocationsPage;