import React from 'react';
import { Link } from 'react-router-dom';
import ImageWithPlaceholder from './ImageWithPlaceholder';

const Header = () => {
  return (
    <header className="relative bg-primary text-white overflow-hidden pb-20">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <ImageWithPlaceholder
          alt="Pizza texture"
          className="w-full h-full"
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=60"
        />
      </div>
      <div className="container mx-auto px-6 pt-20 pb-16 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <h2 className="font-display text-7xl md:text-9xl leading-tight mb-4 animate-fade-in">
            PIZZANYA<br/>
            <span className="text-accent">RAKYAT</span><br/>
            INDONESIA!
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-lg mx-auto lg:mx-0">
            Nikmati sensasi pizza kualitas premium dengan harga kaki lima. Panggang & pilih topping sendiri!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              className="bg-accent text-white px-10 py-4 rounded-lg font-bold text-xl hover:bg-red-700 transition shadow-xl inline-flex items-center justify-center"
              to="/menu"
            >
              <span className="material-symbols-outlined mr-2">shopping_bag</span> LIHAT MENU
            </Link>
            <Link
              className="border-2 border-white/50 text-white px-10 py-4 rounded-lg font-bold text-xl hover:bg-white hover:text-primary transition inline-flex items-center justify-center"
              to="/locations"
            >
              <span className="material-symbols-outlined mr-2">near_me</span> CARI CABANG
            </Link>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-4 bg-accent/20 rounded-full blur-3xl group-hover:bg-accent/30 transition duration-500"></div>
          <ImageWithPlaceholder
            alt="Steaming Hot Pepperoni Pizza"
            className="relative z-10 w-full h-auto drop-shadow-2xl rounded-2xl transition duration-500 group-hover:scale-105"
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
          />
          <div className="absolute -bottom-6 -right-6 bg-accent p-6 rounded-full text-white font-display text-4xl shadow-2xl rotate-12 group-hover:rotate-0 transition duration-500">
            START 35K!
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-10 bg-background-light dark:bg-background-dark ripped-top"></div>
    </header>
  );
};

export default Header;