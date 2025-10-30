import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";

const sliderImages = [
    {
        img: image1,
        title: "Supreme - Buy & Sell Crypto",
        designUrl: "https://www.figma.com/design/7xa6X0RcC9xFjbqPdvWq9w/Home?node-id=0-1&p=f&t=df91ecxQA2UhrrVJ-0",
        liveUrl: ""
    },
    {
        img: image2,
        title: "SYNC - College Society Management System",
        designUrl: "https://www.figma.com/design/4WL985QqRlsnXFiZ9DAGwo/SYNC-UI?node-id=0-1&p=f&t=N7DdvRtgDnnm5ZyR-0",
        liveUrl: ""
    },
    {
        img: image3,
        title: "VanLife - Book a Travel Van",
        designUrl: "https://www.figma.com/design/igDA2NiMDhoaIIAqm5EnTq/-VanLife?t=T7X0aqzqq6yAJQ0G-0",
        liveUrl: ""
    },
	{
        img: image1,
        title: "Supreme - Buy & Sell Crypto",
        designUrl: "https://www.figma.com/design/7xa6X0RcC9xFjbqPdvWq9w/Home?node-id=0-1&p=f&t=df91ecxQA2UhrrVJ-0",
        liveUrl: ""
    },
    {
        img: image2,
        title: "SYNC - College Society Management System",
        designUrl: "https://www.figma.com/design/4WL985QqRlsnXFiZ9DAGwo/SYNC-UI?node-id=0-1&p=f&t=N7DdvRtgDnnm5ZyR-0",
        liveUrl: ""
    },
    {
        img: image3,
        title: "VanLife - Book a Travel Van",
        designUrl: "https://www.figma.com/design/igDA2NiMDhoaIIAqm5EnTq/-VanLife?t=T7X0aqzqq6yAJQ0G-0",
        liveUrl: "#"
    },
];

const HeroSlider = () => {
    return (
        <div className="w-full py-12 pb-16">
            <Swiper
                modules={[Autoplay, EffectCoverflow, Pagination]}
                effect="coverflow"
                grabCursor={true}
                centeredSlides={true}
                slidesPerView="auto"
                loop={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                coverflowEffect={{
                    rotate: 0,
                    stretch: 0,
                    depth: 100,
                    modifier: 2.5,
                    slideShadows: false,
                }}
                speed={800}
                className="pb-12!"
            >
                {sliderImages.map((slide, idx) => (
                    <SwiperSlide key={idx} className="w-[280px]! h-[200px]! md:w-[350px]! md:h-[250px]! lg:w-[450px]! lg:h-80!">
                        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                            <img 
                                src={slide.img} 
                                alt={slide.title} 
                                className="w-full h-full object-cover"
                            />
                            
                            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                            
                            <div className="absolute bottom-16 left-4 right-4 rounded-lg">
                                <h2 className="text-xs lg:text-lg font-semibold text-white truncate">
                                    {slide.title}
                                </h2>
                            </div>

                            <div className="absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap">
                                <a
                                    href={slide.designUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1.5 text-white text-xs rounded-lg bg-white/10 backdrop-blur-sm transition shadow-xl border border-white/30 hover:scale-105 font-semibold"
                                >
                                    View Design
                                </a>
                                {slide.liveUrl && (
                                    <a
                                        href={slide.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-3 py-1.5 text-white text-xs rounded-lg bg-white/10 backdrop-blur-sm transition shadow-xl border border-white/30 hover:scale-105 font-semibold"
                                    >
                                        View Site
                                    </a>
                                )}
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default HeroSlider;