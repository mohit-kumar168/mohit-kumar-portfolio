import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CiCircleMinus } from 'react-icons/ci';

gsap.registerPlugin(ScrollTrigger);

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const faqRefs = useRef([]);
    const answerRefs = useRef([]);
    const iconRefs = useRef([]);
    const titleRef = useRef(null);

    const faqs = [
        {
            id: 1,
            question: "How much time you need to deliver for an end-to-end UI/UX Design project?",
            answer: "Typically, a complete UI/UX design project takes 2-4 weeks depending on complexity. This includes research, wireframing, prototyping, and final designs with multiple revision rounds."
        },
        {
            id: 2,
            question: "What would the cost be like to hire you for a project?",
            answer: "Project costs vary based on scope, complexity, and timeline. I offer both project-based and hourly rates. Let's discuss your specific needs to provide an accurate quote."
        },
        {
            id: 3,
            question: "How do you ensure your designs are both user-friendly and aesthetically appealing?",
            answer: "I follow a user-centered design approach combining research, user testing, and modern design principles. Every design decision is validated through usability testing and iterative feedback."
        },
        {
            id: 4,
            question: "Are you available to work on an hourly rate or is this a project-based engagement?",
            answer: "I'm flexible with both engagement models. For ongoing work, hourly rates work best. For defined scopes, project-based pricing provides better value and clarity."
        }
    ];

    useGSAP(() => {
        // Animate title on scroll
        gsap.from(titleRef.current, {
            opacity: 0,
            y: 50,
            duration: 1,
            scrollTrigger: {
                trigger: titleRef.current,
                start: "top 80%",
                end: "top 50%",
                scrub: 1,
            }
        });

        // Animate each FAQ item on scroll
        faqRefs.current.forEach((faq, index) => {
            if (faq) {
                gsap.from(faq, {
                    opacity: 0,
                    y: 30,
                    duration: 0.8,
                    scrollTrigger: {
                        trigger: faq,
                        start: "top 85%",
                        end: "top 60%",
                        scrub: 1,
                    }
                });
            }
        });
    }, []);

    const toggleFAQ = (index) => {
        const answer = answerRefs.current[index];
        const icon = iconRefs.current[index];
        
        if (openIndex === index) {
            // Close
            gsap.to(answer, {
                height: 0,
                opacity: 0,
                duration: 0.3,
                ease: "power2.inOut"
            });
            gsap.to(icon, {
                rotation: 0,
                duration: 0.3,
                ease: "power2.inOut"
            });
            setOpenIndex(null);
        } else {
            // Close previous
            if (openIndex !== null) {
                gsap.to(answerRefs.current[openIndex], {
                    height: 0,
                    opacity: 0,
                    duration: 0.3,
                    ease: "power2.inOut"
                });
                gsap.to(iconRefs.current[openIndex], {
                    rotation: 0,
                    duration: 0.3,
                    ease: "power2.inOut"
                });
            }
            
            // Open new - FIXED: Use gsap.to instead of gsap.from
            gsap.to(answer, {
                height: "auto",
                opacity: 1,
                duration: 0.4,
                ease: "power2.inOut"
            });
            gsap.to(icon, {
                rotation: 90,
                duration: 0.3,
                ease: "power2.inOut"
            });
            setOpenIndex(index);
        }
    };

    return (
        <div className="bg-linear-to-r from-[#2A1502] to-[#0A0702] text-white px-4 py-16 lg:px-16 lg:py-24 min-h-screen">
            <h1 
                ref={titleRef}
                className="text-4xl lg:text-6xl font-bold mb-12 lg:mb-20 leading-tight"
            >
                Frequently<br />Asked Questions
            </h1>

            <div className="space-y-6">
                {faqs.map((faq, index) => (
                    <div
                        key={faq.id}
                        ref={(el) => (faqRefs.current[index] = el)}
                        className="border-b border-white/20"
                    >
                        <button
                            onClick={() => toggleFAQ(index)}
                            className="w-full flex items-center justify-between py-6 text-left hover:opacity-80 transition-opacity group"
                        >
                            <h3 className="text-lg lg:text-2xl font-medium pr-8 group-hover:text-white/90">
                                {faq.question}
                            </h3>
                                <CiCircleMinus ref={(el) => (iconRefs.current[index] = el)} className='h-8 w-8 lg:h-12 lg:w-12' />
                        </button>

                        <div
                            ref={(el) => (answerRefs.current[index] = el)}
                            className="overflow-hidden"
                            style={{ height: 0, opacity: 0 }}
                        >
                            <p className="text-sm lg:text-base text-white/70 pb-6 pr-12 leading-relaxed">
                                {faq.answer}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;