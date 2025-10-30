import React, { useRef } from "react";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "../App.css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";

gsap.registerPlugin(ScrollTrigger);

const AboutMe = ({ scrollToSection }) => {
  const skillsData = [
    "UI Design",
    "UX Design",
    "Figma",
    "Design System",
    "Logo Design",
    "Fullstack Development",
    "SQL",
  ];

  const projectData = [
    {
      id: 1,
      img: image1,
      title: "Supreme - Buy & Sell Crypto",
      designUrl:
        "https://www.figma.com/design/7xa6X0RcC9xFjbqPdvWq9w/Home?node-id=0-1&p=f&t=df91ecxQA2UhrrVJ-0",
      liveUrl: "",
      desc: "A secure, intuitive crypto marketplace enabling users to buy, sell, and track assets with clean UX, real-time data, and seamless onboarding.",
    },
    {
      id: 2,
      img: image2,
      title: "SYNC - College Society Management System",
      designUrl:
        "https://www.figma.com/design/4WL985QqRlsnXFiZ9DAGwo/SYNC-UI?node-id=0-1&p=f&t=N7DdvRtgDnnm5ZyR-0",
      liveUrl: "",
      desc: "A centralized platform for college societies to manage events, members, and communications with streamlined workflows, attendance tracking, and role-based permissions.",
    },
    {
      id: 3,
      img: image3,
      title: "VanLife - Book a Travel Van",
      designUrl:
        "https://www.figma.com/design/igDA2NiMDhoaIIAqm5EnTq/-VanLife?t=T7X0aqzqq6yAJQ0G-0",
      liveUrl: "",
      desc: "A booking app for travel vans featuring browseable listings, availability calendars, secure payments, and route planning for adventurous road trips.",
    },
  ];

  // Refs for each section
  const containerRef = useRef(null);
  const introRef = useRef(null);
  const skillsRef = useRef(null);
  const processRef = useRef(null);
  const projectsRef = useRef(null);

  useGSAP(() => {
    const sections = [
      introRef.current,
      skillsRef.current,
      processRef.current,
      projectsRef.current,
    ];

    sections.forEach((section, index) => {
      // Fade in animation on scroll
      gsap.fromTo(
        section,
        {
          opacity: 0,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 50%",
            scrub: 1,
            toggleActions: "play none none reverse",
          },
        }
      );

      // Pin each section
      ScrollTrigger.create({
        trigger: section,
        start: "bottom top top bottom",
        duration: 1,
        end: "+=100%",
        pin: true,
        pinSpacing: false,
        anticipatePin: 1,
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div id="about-me" ref={containerRef} className="relative">
      {/* INTRO */}
      <div
        ref={introRef}
        className="text-black flex flex-col lg:flex-row items-center justify-start lg:justify-between gap-8 lg:gap-16 bg-yellow-400 px-4 py-8 lg:p-16 mx-1 lg:mx-2 rounded-t-4xl opacity-75 min-h-80 max-h-250"
      >
        <h1 className="text-2xl lg:text-5xl lg:font-medium leading-relaxed font-relaway lg:w-2/3">
          Helping brands build better digital experiences
        </h1>
        <div className="flex flex-col gap-4 text-justify leading-relaxed text-xs lg:text-sm lg:w-2/3 font-montserrat font-semibold">
          <p>
            I'm a passionate Full-Stack Developer and UI/UX Designer who loves
            transforming ideas into elegant, scalable, and user-focused digital
            products.
          </p>
          <p>
            My approach blends aesthetic design with clean, efficient code,
            ensuring every project not only looks great but performs flawlessly.
          </p>
          <p>
            I'm constantly exploring new frameworks, refining workflows, and
            staying updated with emerging trends to push the boundaries of
            what's possible on the web.
          </p>
        </div>
      </div>

      {/* SKILLS */}
      <div
        ref={skillsRef}
        className="text-black flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 bg-yellow-400 px-4 py-8 lg:p-16 mx-1 lg:mx-2 opacity-75 min-h-80 mx-h-150"
      >
        <h1 className="text-2xl lg:text-5xl lg:font-medium leading-relaxed font-relaway lg:w-1/2">
          Skills
        </h1>
        <div className="flex flex-wrap gap-4 lg:w-1/2">
          {skillsData.map((skill, index) => (
            <h1
              key={index}
              className="flex items-center justify-center text-lg lg:text-xl font-semibold border-2 border-black px-4 py-4 rounded-full hover:bg-black hover:text-yellow-400 hover:border-black cursor-pointer transition-all duration-300"
            >
              {skill}
            </h1>
          ))}
        </div>
      </div>

      {/* HOW I WORK */}
      <div
        ref={processRef}
        className="text-black flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-16 bg-yellow-400 px-4 py-8 lg:p-16 mx-1 lg:mx-2 opacity-75 min-h-60 mx-h-150"
      >
        <h1 className="text-2xl lg:text-5xl lg:font-medium leading-relaxed font-relaway lg:w-1/2">
          How I Work
        </h1>
        <div className="lg:w-1/2">
          <p className="text-base lg:text-lg font-medium pb-8">
            My process is built around clarity, collaboration, and results.
          </p>
          <ul className="text-sm lg:text-lg leading-relaxed space-y-4">
            <li>
              <strong>Discovery — </strong>I begin by learning about your brand,
              audience, and objectives.
            </li>
            <li>
              <strong>Design — </strong>I create wireframes and prototypes to
              visualize solutions early.
            </li>
            <li>
              <strong>Development — </strong>I build using best practices and
              clean code.
            </li>
            <li>
              <strong>Testing — </strong>I test thoroughly before launch.
            </li>
            <li>
              <strong>Launch — </strong>I assist with deployment and follow-up
              support.
            </li>
          </ul>
        </div>
      </div>

      {/* PROJECTS */}
      <div
        id="projects"
        ref={projectsRef}
        className="text-black flex flex-col items-start justify-start gap-8 bg-yellow-400 px-4 py-8 lg:p-12 mx-1 lg:mx-2 opacity-75 min-h-80 mx-h-150 rounded-b-xl"
      >
        <h1 className="text-2xl lg:text-5xl lg:font-medium leading-relaxed font-relaway">
          Projects
        </h1>
        <div className="w-full space-y-8">
          <Swiper
            direction={"vertical"}
            pagination={{
              clickable: true,
            }}
			autoplay={{
				delay: 2000,
				disableOnInteraction: false,
				pauseOnMouseEnter: true,
			}}
            modules={[Pagination, Autoplay]}
            className="mySwiper"
			slidesPerView={1}
			centeredSlides={true}
          >
            {projectData.map((project) => (
              <SwiperSlide key={project.id}>
              <div
                className="flex flex-col lg:flex-row gap-6 lg:gap-12 bg-white/30 backdrop-blur-2xl rounded-xl px-6 py-8 lg:px-8 lg:py-12 hover:scale-102 transition-transform duration-300 cursor-pointer"
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full lg:w-1/3 rounded-lg object-cover"
                />
                <div className="flex flex-col items-start justify-center gap-4 lg:gap-6 lg:w-2/3">
                  <span className="text-xs lg:text-sm font-semibold text-black border-2 border-black px-3 py-1.5 lg:px-4 lg:py-2 rounded-full hover:bg-black hover:text-yellow-400 transition-all duration-300">
                    UX/UI Design
                  </span>
                  <h2 className="text-2xl lg:text-4xl font-semibold">
                    {project.title}
                  </h2>
                  <p className="text-xs lg:text-sm leading-relaxed">
                    {project.desc}
                  </p>
                  <a
                    href={project.designUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm lg:text-base text-blue-600 hover:text-blue-800 hover:underline font-medium"
                  >
                    View Design →
                  </a>
                </div>
              </div>
			  </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
