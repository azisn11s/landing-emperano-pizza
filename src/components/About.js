import React from 'react';
import { Link } from 'react-router-dom';
import ImageWithPlaceholder from './ImageWithPlaceholder';

const About = () => {
  return (
    <div className="py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-display text-primary dark:text-white mb-8 text-center">Tentang Kami</h1>

        <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-lg p-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-display text-primary dark:text-white mb-4">Sejarah Emperano Pizza</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Berdiri sejak 2020, Emperano Pizza lahir dari kecintaan akan kuliner Italia yang diadaptasi
                dengan selera lokal Indonesia. Kami percaya bahwa pizza lezat tidak harus mahal.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Dengan konsep street food yang inovatif, kami membawa pengalaman menikmati pizza premium
                dengan harga terjangkau langsung ke pinggir jalan.
              </p>
            </div>
            <div className="flex justify-center">
              <ImageWithPlaceholder
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
                alt="Emperano Pizza Logo"
                className="w-full max-w-xs"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-lg p-6 text-center">
            <div className="text-accent text-4xl mb-4">🍕</div>
            <h3 className="text-xl font-display text-primary dark:text-white mb-2">Kualitas Premium</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Bahan baku terbaik dengan resep otentik Italia
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-lg p-6 text-center">
            <div className="text-accent text-4xl mb-4">💰</div>
            <h3 className="text-xl font-display text-primary dark:text-white mb-2">Harga Terjangkau</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Pizza enak tanpa harus merogoh kocek dalam-dalam
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-lg p-6 text-center">
            <div className="text-accent text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-display text-primary dark:text-white mb-2">Mudah Diakses</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Hadir di tengah masyarakat dengan konsep street food
            </p>
          </div>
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

export default About;