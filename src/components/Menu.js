import React from 'react';
import menuData from '../data/menu.json';
import { Link } from 'react-router-dom';
import ImageWithPlaceholder from './ImageWithPlaceholder';

const Menu = () => {
  const popularItems = menuData.filter(item => item.popular);

  return (
    <section className="py-20 px-6" id="menu">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="bg-accent text-white px-4 py-1 rounded font-bold text-sm">FAVORIT</span>
            <h2 className="text-4xl md:text-5xl font-display mt-2 text-primary dark:text-white">BEST SELLERS</h2>
          </div>
          <Link className="text-primary dark:text-white font-bold hover:text-accent underline transition" to="/full-menu">Lihat Semua Menu</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularItems.map((item) => (
            <div key={item.id} className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-lg border border-black/5 dark:border-white/5 group">
              <div className="relative overflow-hidden h-48">
                <ImageWithPlaceholder
                  alt={item.name}
                  className="w-full h-full"
                  src={item.image}
                />
                <div className="absolute top-4 right-4 bg-primary text-white font-bold px-3 py-1 rounded-full text-sm">{`Rp${(item.price / 1000).toFixed(0)}K`}</div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl mb-2 text-zinc-900 dark:text-white uppercase">{item.name}</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">{item.description}</p>
                <button className="w-full bg-zinc-100 dark:bg-zinc-800 text-primary dark:text-white py-3 rounded-lg font-bold hover:bg-accent hover:text-white dark:hover:bg-accent transition flex items-center justify-center">
                  <span className="material-symbols-outlined mr-2">add_shopping_cart</span> TAMBAH
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;