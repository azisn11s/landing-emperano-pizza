import React from 'react';
import ImageWithPlaceholder from './ImageWithPlaceholder';

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-white py-12 px-6">
      <div className="container mx-auto grid md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="font-display text-4xl mb-6 tracking-widest">EMPERANO</h2>
          <p className="text-zinc-400 max-w-md mb-8">
            Pelopor street-food pizza di Indonesia. Menghadirkan rasa autentik Italia dengan kearifan lokal yang ramah di kantong rakyat.
          </p>
          <div className="flex space-x-4">
            <a className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-accent transition" href="https://instagram.com/emperano.pizza" target="_blank" rel="noopener noreferrer">
              <div className="w-5 h-5">
                <ImageWithPlaceholder
                  alt="Instagram"
                  className="w-5 h-5"
                  src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
                />
              </div>
            </a>
            <a className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-accent transition" href="https://facebook.com/emperano.pizza" target="_blank" rel="noopener noreferrer">
              <div className="w-5 h-5">
                <ImageWithPlaceholder
                  alt="Facebook"
                  className="w-5 h-5"
                  src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
                />
              </div>
            </a>
            <a className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-accent transition" href="https://twitter.com/emperano.pizza" target="_blank" rel="noopener noreferrer">
              <div className="w-5 h-5">
                <ImageWithPlaceholder
                  alt="Twitter"
                  className="w-5 h-5"
                  src="https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg"
                />
              </div>
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-accent uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-4 text-zinc-400">
            <li><a className="hover:text-white transition" href="/#/menu">Menu Lengkap</a></li>
            <li><a className="hover:text-white transition" href="/#/locations">Lokasi Stall</a></li>
            <li><a className="hover:text-white transition" href="/#/about">Tentang Kami</a></li>
            <li><a className="hover:text-white transition" href="mailto:hello@emperano.com">Hubungi Kami</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-accent uppercase tracking-widest">Contact</h4>
          <ul className="space-y-4 text-zinc-400">
            <li className="flex items-start">
              <span className="material-symbols-outlined text-sm mr-2 mt-1">mail</span>
              hello@emperano.com
            </li>
            <li className="flex items-start">
              <span className="material-symbols-outlined text-sm mr-2 mt-1">phone</span>
              +62 812 3456 7890
            </li>
            <li className="flex items-start">
              <span className="material-symbols-outlined text-sm mr-2 mt-1">location_on</span>
              Bandung, Indonesia
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-16 pt-8 border-t border-zinc-800 text-center text-zinc-500 text-sm">
        © 2024 EMPERANO PIZZA. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;