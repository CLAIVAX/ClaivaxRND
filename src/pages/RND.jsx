import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import FocusAreas from '../components/FocusAreas';
import Values from '../components/Values';
import Prototypes from '../components/Prototypes';
import Clients from '../components/Clients';

const RND = () => {
    return (
        <div className="bg-brand-blue min-h-screen text-white">
            <Navbar />
            <Hero />
            <Values />
            <FocusAreas />
            <Prototypes />
            <Clients />
            <Footer />
        </div>
    );
};

export default RND;
