import React from 'react';
import Header from './Header';
import Menu from './Menu';
import Locations from './Locations';
import Franchise from './Franchise';
import Footer from './Footer';

const Home = ({ darkMode, toggleDarkMode }) => {
  return (
    <div>
      <Header />
      <Menu />
      <Locations />
      <Franchise />
      <Footer />
    </div>
  );
};

export default Home;