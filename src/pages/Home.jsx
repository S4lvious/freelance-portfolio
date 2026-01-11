import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Advantages from '../components/Advantages';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <Advantages />
            <Projects />
            <Contact />

            {/* Footer */}
            <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-800">
                <p>&copy; {new Date().getFullYear()} Salvatore Liccardo. All rights reserved.</p>
            </footer>
        </>
    );
};

export default Home;
