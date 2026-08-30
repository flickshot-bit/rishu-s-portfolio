"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Code2,
  Cpu,
  Lightbulb,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
  Star,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [introComplete, setIntroComplete] = useState(false);

  /*
   * =========================================================
   * INTRO SCREEN TIMER
   * =========================================================
   */

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIntroComplete(true);
    }, 2400);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  /*
   * =========================================================
   * GSAP ANIMATIONS
   * =========================================================
   */

  useEffect(() => {
    if (!introComplete) return;

    const ctx = gsap.context(() => {
      /*
       * -------------------------------------------------------
       * HERO INTRO
       * -------------------------------------------------------
       */

      const heroTimeline = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      heroTimeline
        .from(".navbar", {
          y: -40,
          opacity: 0,
          duration: 0.8,
        })
        .from(
          ".hero-small",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.3"
        )
        .from(
          ".hero-title-line",
          {
            yPercent: 120,
            opacity: 0,
            duration: 1,
            stagger: 0.12,
          },
          "-=0.3"
        )
        .from(
          ".hero-divider",
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.7,
          },
          "-=0.5"
        )
        .from(
          ".hero-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4"
        )
        .from(
          ".hero-buttons",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.4"
        )
        .from(
          ".hero-photo-frame",
          {
            scale: 0.88,
            opacity: 0,
            rotate: 2,
            duration: 1.2,
          },
          "-=1"
        );

      /*
       * -------------------------------------------------------
       * HERO IMAGE PARALLAX
       * -------------------------------------------------------
       */

      gsap.to(".hero-photo", {
        y: -100,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      /*
       * -------------------------------------------------------
       * HERO ORB PARALLAX
       * -------------------------------------------------------
       */

      gsap.to(".hero-orb", {
        y: -220,
        x: 100,
        rotation: 180,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      /*
       * -------------------------------------------------------
       * HERO CONTENT PARALLAX
       * -------------------------------------------------------
       */

      gsap.to(".hero-content", {
        y: -80,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      /*
       * -------------------------------------------------------
       * GENERAL REVEALS
       * -------------------------------------------------------
       */

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 80,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      /*
       * -------------------------------------------------------
       * SECTION HEADINGS
       * -------------------------------------------------------
       */

      gsap.utils.toArray<HTMLElement>(".section-title").forEach((element) => {
        const heading = element.querySelector("h2");

        if (!heading) return;

        gsap.fromTo(
          heading,
          {
            y: 100,
            opacity: 0,
            skewY: 3,
          },
          {
            y: 0,
            opacity: 1,
            skewY: 0,
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: element,
              start: "top 82%",
              once: true,
            },
          }
        );
      });

      /*
       * -------------------------------------------------------
       * INTEREST CARDS
       * -------------------------------------------------------
       */

      gsap.fromTo(
        ".interest-card",
        {
          y: 100,
          opacity: 0,
          rotateX: 12,
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1,
          stagger: 0.14,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".interests-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      /*
       * -------------------------------------------------------
       * INTEREST CARD HOVER
       * -------------------------------------------------------
       */

      gsap.utils
        .toArray<HTMLElement>(".interest-card")
        .forEach((card) => {
          const icon = card.querySelector(".interest-icon");

          const handleEnter = () => {
            gsap.to(card, {
              y: -8,
              duration: 0.35,
              ease: "power3.out",
            });

            if (icon) {
              gsap.to(icon, {
                rotate: 180,
                scale: 1.1,
                duration: 0.5,
                ease: "power3.out",
              });
            }
          };

          const handleLeave = () => {
            gsap.to(card, {
              y: 0,
              duration: 0.35,
              ease: "power3.out",
            });

            if (icon) {
              gsap.to(icon, {
                rotate: 0,
                scale: 1,
                duration: 0.5,
                ease: "power3.out",
              });
            }
          };

          card.addEventListener("mouseenter", handleEnter);
          card.addEventListener("mouseleave", handleLeave);

          return () => {
            card.removeEventListener("mouseenter", handleEnter);
            card.removeEventListener("mouseleave", handleLeave);
          };
        });

      /*
       * -------------------------------------------------------
       * LEARNING ITEMS
       * -------------------------------------------------------
       */

      gsap.fromTo(
        ".learning-item",
        {
          x: -70,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.16,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".learning-list",
            start: "top 82%",
            once: true,
          },
        }
      );

      /*
       * -------------------------------------------------------
       * LEARNING ICON FLOAT
       * -------------------------------------------------------
       */

      gsap.utils.toArray<HTMLElement>(".learning-icon").forEach((icon) => {
        gsap.to(icon, {
          y: -5,
          repeat: -1,
          yoyo: true,
          duration: 1.5,
          ease: "sine.inOut",
        });
      });

      /*
       * -------------------------------------------------------
       * PROJECT CARDS
       * -------------------------------------------------------
       */

      gsap.fromTo(
        ".project-card",
        {
          y: 100,
          opacity: 0,
          scale: 0.96,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.16,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".projects-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      /*
       * -------------------------------------------------------
       * PROJECT CARD HOVER
       * -------------------------------------------------------
       */

      gsap.utils
        .toArray<HTMLElement>(".project-card")
        .forEach((card) => {
          const icon = card.querySelector(".project-card-icon");
          const arrow = card.querySelector(".project-card-bottom svg");

          const handleEnter = () => {
            gsap.to(card, {
              y: -10,
              duration: 0.4,
              ease: "power3.out",
            });

            if (icon) {
              gsap.to(icon, {
                rotate: 15,
                scale: 1.12,
                duration: 0.4,
                ease: "power3.out",
              });
            }

            if (arrow) {
              gsap.to(arrow, {
                x: 6,
                y: -6,
                duration: 0.35,
                ease: "power3.out",
              });
            }
          };

          const handleLeave = () => {
            gsap.to(card, {
              y: 0,
              duration: 0.4,
              ease: "power3.out",
            });

            if (icon) {
              gsap.to(icon, {
                rotate: 0,
                scale: 1,
                duration: 0.4,
                ease: "power3.out",
              });
            }

            if (arrow) {
              gsap.to(arrow, {
                x: 0,
                y: 0,
                duration: 0.35,
                ease: "power3.out",
              });
            }
          };

          card.addEventListener("mouseenter", handleEnter);
          card.addEventListener("mouseleave", handleLeave);

          return () => {
            card.removeEventListener("mouseenter", handleEnter);
            card.removeEventListener("mouseleave", handleLeave);
          };
        });

      /*
       * -------------------------------------------------------
       * MARQUEE
       * -------------------------------------------------------
       */

      gsap.to(".marquee-track", {
        xPercent: -35,
        ease: "none",
        scrollTrigger: {
          trigger: ".marquee-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      /*
       * -------------------------------------------------------
       * FACTS
       * -------------------------------------------------------
       */

      gsap.fromTo(
        ".fact-main",
        {
          x: -80,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".facts-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".facts-list div",
        {
          x: 60,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".facts-list",
            start: "top 82%",
            once: true,
          },
        }
      );

      /*
       * -------------------------------------------------------
       * CONTACT TITLE
       * -------------------------------------------------------
       */

      gsap.fromTo(
        ".contact-title span",
        {
          yPercent: 120,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".contact-section",
            start: "top 75%",
            once: true,
          },
        }
      );

      /*
       * -------------------------------------------------------
       * CONTACT DESCRIPTION
       * -------------------------------------------------------
       */

      gsap.fromTo(
        ".contact-description",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".contact-section",
            start: "top 70%",
            once: true,
          },
        }
      );

      /*
       * -------------------------------------------------------
       * CONTACT BUTTON
       * -------------------------------------------------------
       */

      gsap.fromTo(
        ".contact-button",
        {
          y: 30,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: ".contact-section",
            start: "top 65%",
            once: true,
          },
        }
      );

      /*
       * -------------------------------------------------------
       * CONTACT GLOW
       * -------------------------------------------------------
       */

      gsap.to(".contact-glow", {
        scale: 1.35,
        opacity: 0.8,
        ease: "none",
        scrollTrigger: {
          trigger: ".contact-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      /*
       * -------------------------------------------------------
       * NAVBAR SCROLL EFFECT
       * -------------------------------------------------------
       */

      ScrollTrigger.create({
        start: "top -100",
        end: 99999,

        onEnter: () => {
          gsap.to(".navbar", {
            backgroundColor: "rgba(10, 10, 10, 0.9)",
            boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
            duration: 0.3,
          });
        },

        onLeaveBack: () => {
          gsap.to(".navbar", {
            backgroundColor: "rgba(10, 10, 10, 0.68)",
            boxShadow: "none",
            duration: 0.3,
          });
        },
      });

      /*
       * -------------------------------------------------------
       * SCROLL PROGRESS
       * -------------------------------------------------------
       */

      ScrollTrigger.create({
        start: "top top",
        end: "max",

        onUpdate: (self) => {
          gsap.set(".scroll-progress", {
            scaleY: self.progress,
          });
        },
      });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => {
      ctx.revert();
    };
  }, [introComplete]);

  return (
    <main ref={pageRef}>
      {/* =====================================================
          SCROLL PROGRESS
      ===================================================== */}

      <div className="scroll-progress" />

      {/* =====================================================
          INTRO SCREEN
      ===================================================== */}

      <div className={`intro-screen ${introComplete ? "intro-hide" : ""}`}>
        <div className="intro-number">08</div>

        <div className="intro-center">
          <p>WELCOME TO MY PORTFOLIO</p>

          <h1>
            RISHU
            <span>KUMAR</span>
          </h1>

          <div className="intro-line">
            <div />
          </div>

          <small>STUDENT • CREATOR • FUTURE BUILDER</small>
        </div>

        <div className="intro-bottom">
          <span>CLASS 08</span>
          <span>2026</span>
        </div>
      </div>

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className="navbar">
        <a href="#home" className="logo">
          RK<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#interests">Interests</a>
          <a href="#learning">Learning</a>
          <a href="#projects">Projects</a>
        </nav>

        <a href="#contact" className="nav-cta">
          Say Hello
          <ArrowUpRight size={15} />
        </a>
      </header>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="hero student-hero" id="home">
        <div className="hero-grid" />
        <div className="noise" />

        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-orb" />

        <div className="hero-photo-frame">
          <Image
            src="/profile.jpg"
            alt="Rishu Kumar"
            fill
            priority
            className="hero-photo"
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 70vw, 650px"
          />

          <div className="photo-gradient" />
        </div>

        <div className="hero-content">
          <div className="hero-small">
            <span className="available-dot" />
            <MapPin size={13} />
            CLASS 08 — INDIA
          </div>

          <div className="hero-title">
            <div className="title-mask">
              <h1 className="hero-title-line">
                Hi, I&apos;m
              </h1>
            </div>

            <div className="title-mask">
              <h1 className="hero-title-line">
                <span>Rishu.</span>
              </h1>
            </div>

            <div className="title-mask">
              <h1 className="hero-title-line">
                I love tech.
              </h1>
            </div>
          </div>

          <div className="hero-divider" />

          <p className="hero-description">
            I&apos;m a Class 8 student who loves technology, computers,
            coding and learning how things work. I&apos;m just getting
            started — but I&apos;m excited about where technology can take me.
          </p>

          <div className="hero-buttons">
            <a href="#about" className="primary-btn">
              Discover My Story
              <ArrowDown size={16} />
            </a>

            <a href="#projects" className="text-btn">
              See My Projects
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>

          <div className="scroll-line">
            <div />
          </div>

          <span>01 / 06</span>
        </div>
      </section>

      {/* =====================================================
          ABOUT
      ===================================================== */}

      <section className="section about-section" id="about">
        <div className="section-top">
          <span>01 / ABOUT ME</span>
          <span>MY INTRODUCTION</span>
        </div>

        <div className="about-grid">
          <div className="section-title reveal">
            <p className="eyebrow">WHO AM I?</p>

            <h2>
              A student with
              <span> big curiosity.</span>
            </h2>
          </div>

          <div className="about-copy reveal">
            <p className="large-copy">
              I&apos;m Rishu Kumar, a Class 8 student who enjoys exploring
              technology and discovering what I can create with it.
            </p>

            <p>
              I enjoy learning about computers, coding, websites and new
              technologies. I believe that being curious and trying things
              myself is one of the best ways to learn.
            </p>

            <p>
              This portfolio is a small introduction to who I am, what
              I&apos;m interested in and some of the things I&apos;m learning
              and building.
            </p>

            <div className="student-stats">
              <div>
                <strong>08</strong>
                <span>Class</span>
              </div>

              <div>
                <strong>∞</strong>
                <span>Ideas</span>
              </div>

              <div>
                <strong>01</strong>
                <span>Journey</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          MARQUEE
      ===================================================== */}

      <section className="marquee-section">
        <div className="marquee-track">
          <span>LEARN</span>
          <i>✦</i>
          <span>CREATE</span>
          <i>✦</i>
          <span>EXPLORE</span>
          <i>✦</i>
          <span>EXPERIMENT</span>
          <i>✦</i>
          <span>BUILD</span>
          <i>✦</i>
          <span>LEARN</span>
          <i>✦</i>
        </div>
      </section>

      {/* =====================================================
          INTERESTS
      ===================================================== */}

      <section className="section interests-section" id="interests">
        <div className="section-top">
          <span>02 / INTERESTS</span>
          <span>THINGS I LIKE</span>
        </div>

        <div className="section-title reveal">
          <p className="eyebrow">CURIOUS ABOUT</p>

          <h2>
            Things that
            <span> excite me.</span>
          </h2>
        </div>

        <div className="interests-grid">
          <div className="interest-card">
            <div className="interest-number">01</div>

            <div className="interest-icon">
              <Code2 size={21} />
            </div>

            <h3>Coding</h3>

            <p>
              Learning how to write code and turn simple ideas into things
              that actually work.
            </p>

            <div className="interest-tag">CODE</div>
          </div>

          <div className="interest-card">
            <div className="interest-number">02</div>

            <div className="interest-icon">
              <Cpu size={21} />
            </div>

            <h3>Technology</h3>

            <p>
              Exploring computers, AI, gadgets and understanding how
              technology works behind the screen.
            </p>

            <div className="interest-tag">TECH</div>
          </div>

          <div className="interest-card">
            <div className="interest-number">03</div>

            <div className="interest-icon">
              <Lightbulb size={21} />
            </div>

            <h3>Ideas</h3>

            <p>
              Coming up with new ideas, experimenting with them and seeing
              what I can create.
            </p>

            <div className="interest-tag">CREATE</div>
          </div>

          <div className="interest-card">
            <div className="interest-number">04</div>

            <div className="interest-icon">
              <Rocket size={21} />
            </div>

            <h3>Future Tech</h3>

            <p>
              Curious about AI, robotics, software and the technology that
              could shape the future.
            </p>

            <div className="interest-tag">FUTURE</div>
          </div>
        </div>
      </section>

      {/* =====================================================
          LEARNING
      ===================================================== */}

      <section className="section learning-section" id="learning">
        <div className="section-top">
          <span>03 / LEARNING</span>
          <span>MY JOURNEY</span>
        </div>

        <div className="learning-grid">
          <div className="section-title reveal">
            <p className="eyebrow">CURRENTLY LEARNING</p>

            <h2>
              One step at
              <span> a time.</span>
            </h2>
          </div>

          <div className="learning-list">
            <div className="learning-item">
              <div className="learning-icon">
                <Code2 size={19} />
              </div>

              <div>
                <span>01</span>
                <h3>Python</h3>
                <p>
                  Learning programming fundamentals and writing small
                  programs.
                </p>
              </div>

              <div className="learning-status">LEARNING</div>
            </div>

            <div className="learning-item">
              <div className="learning-icon">
                <Code2 size={19} />
              </div>

              <div>
                <span>02</span>
                <h3>HTML &amp; CSS</h3>
                <p>
                  Learning how websites are structured, styled and made
                  responsive.
                </p>
              </div>

              <div className="learning-status">LEARNING</div>
            </div>

            <div className="learning-item">
              <div className="learning-icon">
                <Sparkles size={19} />
              </div>

              <div>
                <span>03</span>
                <h3>AI &amp; Technology</h3>
                <p>
                  Exploring what AI can do and understanding the basics
                  behind modern technology.
                </p>
              </div>

              <div className="learning-status">EXPLORING</div>
            </div>

            <div className="learning-item">
              <div className="learning-icon">
                <BookOpen size={19} />
              </div>

              <div>
                <span>04</span>
                <h3>Computer Science</h3>
                <p>
                  Building a foundation by learning how computers and
                  software work.
                </p>
              </div>

              <div className="learning-status">CURIOUS</div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          PROJECTS
      ===================================================== */}

      <section className="section projects-section" id="projects">
        <div className="section-top">
          <span>04 / PROJECTS</span>
          <span>THINGS I&apos;VE MADE</span>
        </div>

        <div className="section-title reveal">
          <p className="eyebrow">MY EXPERIMENTS</p>

          <h2>
            Learning by
            <span> making.</span>
          </h2>
        </div>

        <div className="projects-grid">
          <ProjectCard
            number="01"
            title="My First Website"
            category="WEB"
            description="A simple website created while learning HTML and CSS and understanding how webpages are built."
            icon={<Code2 size={21} />}
          />

          <ProjectCard
            number="02"
            title="Python Experiments"
            category="PYTHON"
            description="Small programs and experiments created while learning Python programming fundamentals."
            icon={<Code2 size={21} />}
          />

          <ProjectCard
            number="03"
            title="Tech Ideas"
            category="EXPLORATION"
            description="A collection of ideas and experiments around AI, technology and things I would like to build in the future."
            icon={<Lightbulb size={21} />}
          />

          <ProjectCard
            number="04"
            title="Future Projects"
            category="COMING SOON"
            description="More projects are on the way as I continue learning, experimenting and getting better at technology."
            icon={<Rocket size={21} />}
          />
        </div>
      </section>

      {/* =====================================================
          FUN FACTS
      ===================================================== */}

      <section className="section facts-section">
        <div className="section-top">
          <span>05 / MORE ABOUT ME</span>
          <span>JUST FOR FUN</span>
        </div>

        <div className="facts-grid">
          <div className="fact-main reveal">
            <Star size={20} />

            <h2>
              Still learning.
              <br />
              Still curious.
              <br />
              <span>Still building.</span>
            </h2>
          </div>

          <div className="facts-list reveal">
            <div>
              <span>01</span>
              <p>I enjoy discovering new technology.</p>
            </div>

            <div>
              <span>02</span>
              <p>I like experimenting instead of just reading.</p>
            </div>

            <div>
              <span>03</span>
              <p>I want to build useful things in the future.</p>
            </div>

            <div>
              <span>04</span>
              <p>My biggest skill right now is curiosity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CONTACT
      ===================================================== */}

      <section className="contact-section student-contact" id="contact">
        <div className="contact-glow" />
        <div className="noise" />

        <div className="contact-inner">
          <p className="eyebrow">LET&apos;S CONNECT</p>

          <h2 className="contact-title">
            <span>Keep learning.</span>
            <span>
              Keep <em>creating.</em>
            </span>
          </h2>

          <p className="contact-description">
            Thanks for visiting my portfolio. I&apos;m excited to keep
            learning, building and exploring the world of technology.
          </p>

          <a
            href="mailto:hello@example.com"
            className="contact-button"
          >
            <Mail size={18} />
            Say Hello
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">
        <span>© 2026 RISHU KUMAR</span>

        <span>CLASS 08 • FUTURE BUILDER</span>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}


/* =========================================================
   PROJECT CARD COMPONENT
========================================================= */

function ProjectCard({
  number,
  title,
  category,
  description,
  icon,
}: {
  number: string;
  title: string;
  category: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span>{number}</span>

        <div className="project-card-icon">
          {icon}
        </div>
      </div>

      <div className="project-card-content">
        <p>{category}</p>

        <h3>{title}</h3>

        <div className="project-card-line" />

        <span>{description}</span>
      </div>

      <div className="project-card-bottom">
        <span>EXPERIMENT</span>

        <ArrowUpRight size={17} />
      </div>
    </article>
  );
}