import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Advantages from '../components/Advantages';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import BookingModal from '../components/BookingModal'; // Global Modal

const Home = () => {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    return (
        <>
            <Navbar onOpenBooking={() => setIsBookingOpen(true)} />
            <Hero />
            <Advantages />
            <Projects />
            <Contact onOpenBooking={() => setIsBookingOpen(true)} />

            {/* Global Booking Modal */}
            <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

            {/* Footer */}
            <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-800">
                <p>&copy; {new Date().getFullYear()} Salvatore Liccardo. All rights reserved.</p>
            </footer>
        </>
    );
};

export default Home;
