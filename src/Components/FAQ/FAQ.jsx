import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import '../../CSS_CODE/FAQ/FAQ.css';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: 'What wheel sizes do you support?',
    a: 'We support all standard wheel sizes from 15" to 26". Use our Size Selector tool to find the perfect fit for your vehicle.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Standard delivery is 48-72 hours across India. We ship pan-India with tracking on every order.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Currently we ship within India only. International shipping is coming soon — drop us a DM on Instagram to get notified.',
  },
  {
    q: 'What is your return policy?',
    a: "Easy 7-day returns if the product doesn't fit or has any defect. We cover the return shipping cost.",
  },
  {
    q: 'How do I install the camo net?',
    a: 'Super simple — elastic edges stretch over your spare wheel in under 2 minutes. No tools needed. Video guide included with every order.',
  },
  {
    q: 'Are the Persian mats machine washable?',
    a: 'Yes! Our mats use a waterproof backing and colorfast dyes. Machine wash cold, air dry. They look brand new every time.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const sectionRef = useRef(null);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const header = sectionRef.current.querySelectorAll(
        '.faq__eyebrow, .faq__heading, .faq__subtext'
      );
      const items = sectionRef.current.querySelectorAll('.faq__item');

      gsap.fromTo(
        header,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        items,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="faq" className="faq" ref={sectionRef}>
      <div className="faq__container">
        {/* Header */}
        <div className="faq__header">
          <p className="faq__eyebrow">[ SUPPORT ]</p>
          <h2 className="faq__heading">FREQUENTLY ASKED</h2>
          <p className="faq__subtext">
            Everything you need to know before you gear up.
          </p>
        </div>

        {/* Accordion */}
        <div className="faq__list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`faq__item${isOpen ? ' faq__item--active' : ''}`}
              >
                <button
                  className="faq__question"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq__question-text">{item.q}</span>
                  <span className={`faq__chevron${isOpen ? ' faq__chevron--open' : ''}`}>
                    <ChevronDown size={18} strokeWidth={2} />
                  </span>
                </button>

                <div
                  className="faq__answer-wrap"
                  style={{ maxHeight: isOpen ? '400px' : '0' }}
                >
                  <p className="faq__answer">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
