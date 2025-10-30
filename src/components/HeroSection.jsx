import React, { useState, useEffect } from 'react'
import HeroSlider from './HeroSlider'

const RotatingText = ({ texts = [] }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % texts.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [texts])

    return (
        <span className="text-yellow-400 font-bold fade-text text-montserrat">
            {texts[currentIndex]}
        </span>
    );
};

const HeroSection = ({ scrollToSection }) => {
    const phrases = [
        "I design.",
        "I develop.",
        "I deliver."
    ];
    return (
        <div id='hero' className="relative w-full">
            {/* Hero content section */}
            <div className="relative flex items-center justify-center h-screen w-screen bg-cover bg-center">
                <div className="absolute -top-130 -center-50 z-10 size-200 md:size-200 lg:size-250 blur-2xl rounded-full bg-radial-[at_25%_25%] from-yellow-200 to-yellow-900 to-75% shadow-xl/80 shadow-yellow-500/30">
                </div>
                <div className="absolute top-30 lg:top-50 md:top-40 z-20 text-white px-2 flex flex-col items-center justify-center">
                    <h1 className="text-4xl lg:text-6xl text-center">Mohit, <RotatingText texts={phrases} /></h1>
                    <p className="font-semibold text-center text-sm lg:text-lg font-mono mt-4 lg:mt-8">Bridging creativity and code to build elegant, <br /> user-centered web experiences.</p>
                    <button onClick={() => scrollToSection("contact")} className="mt-8 border-2 border-white text-white hover:text-black hover:border-none hover:bg-yellow-300 font-semibold py-1 px-2 text-xs rounded-lg lg:py-2 lg:px-4 lg:text-sm lg:rounded-xl">Get in Touch</button>
                </div>
            </div>
            <div className="relative flex items-center justify-center bg-linear-to-r px-4 lg:px-16 from-[#2A1502] to-[#0A0702] w-full py-12 -mt-100 md:-mt-180 lg:-mt-50">
                <HeroSlider />
            </div>
        </div>
    )
}

export default HeroSection