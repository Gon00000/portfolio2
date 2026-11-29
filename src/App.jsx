import { useState, useRef, useEffect } from "react";
import ParticlesBackground from "./ParticlesBackground";
import profile from "./assets/profile.webp";
import proj1 from "./assets/proj1.jpg";
import proj2 from "./assets/proj2.jpg";
import proj3 from "./assets/proj3.jpg";
import "./App.css";
import Contact from "./Contact";
import TypewriterQuote from "./TypewriterQuote";
import Loader from "./Loader";

const info = {
  name: "Psalmer Gon Clarabal",
  title: "Web Developer",
  intro: "Building simple solutions for complex problems.",
  photo: profile,

  about: [
    "I'm Psalmer G. Clarabal, a web developer and college student who enjoys turning ideas into working websites and apps.",
    "I build with React and JavaScript, and I've worked on both web and mobile projects, including a todo app and Gakupres, a student attendance tracker built with my group.",
    "I'm always learning, whether that's cleaner code, better designs, or new tools. I'm looking for opportunities where I can grow and help build useful systems.",
  ],

  works: [
    {
      title: "Stockroom",
      description:
        "A warehouse inventory system that tracks stock levels, reorder points, and low or out-of-stock alerts, with search, filters, and quick stock adjustments.",
      image: proj3,
      link: "https://inventory-app-umber-three.vercel.app/",
    },
    {
      title: "TODO-App",
      description:
        "A Project from 2nd Year studying in college, a simple todo app that can add, delete, and edit tasks.",
      image: proj1,
      link: "https://myfirstreactapp-1.onrender.com/",
    },
    {
      title: "Gakupres",
      description:
        "A group project from 3rd Year studying in college, a student Attendance Tracker App.",
      image: proj2,
      link: "https://expo.dev/accounts/gakupres/projects/gakupres/builds/a76594a8-4af7-403a-9240-d5dc8a527666",
    },
  ],
};

const pages = ["Home", "About Me", "Works", "Contact"];

const HIDE_MENU_AFTER = 3000;
const DURATION = 520;

export default function App() {
  const [current, setCurrent] = useState(0);
  const [showMenu, setShowMenu] = useState(true);
  const trackRef = useRef(null);
  const pos = useRef(0);
  const raf = useRef(null);
  const start = useRef(null);
  const last = pages.length - 1;

  
  function render() {
    const track = trackRef.current;
    if (!track) return;
    [...track.children].forEach((page, i) => {
      const d = i - pos.current;
      const a = Math.min(1, Math.abs(d));
      const incoming = d > 0;
      page.style.transform = `scale(${incoming ? 1 - a * 0.5 : 1 + a * 0.7})`;
      page.style.opacity = 1 - a;
      page.style.zIndex = incoming ? 1 : 2;
      page.style.visibility = Math.abs(d) >= 1 ? "hidden" : "visible";
      page.style.pointerEvents = Math.abs(d) < 0.5 ? "auto" : "none";
    });
  }

  function goTo(index) {
    const to = Math.max(0, Math.min(last, index));
    cancelAnimationFrame(raf.current);
    const from = pos.current;
    const t0 = performance.now();
    setCurrent(to);

    function step(now) {
      const k = Math.min(1, (now - t0) / DURATION);
      const eased = 1 - Math.pow(1 - k, 3);
      pos.current = from + (to - from) * eased;
      render();
      if (k < 1) raf.current = requestAnimationFrame(step);
    }
    raf.current = requestAnimationFrame(step);
  }

  useEffect(() => {
    render();
    return () => cancelAnimationFrame(raf.current);
  }, []);

  useEffect(() => {
    let timer;
    function wake() {
      setShowMenu(true);
      clearTimeout(timer);
      timer = setTimeout(() => setShowMenu(false), HIDE_MENU_AFTER);
    }
    wake();
    const events = ["mousemove", "touchstart", "touchmove", "keydown", "click", "scroll"];
    events.forEach((e) => window.addEventListener(e, wake, { passive: true, capture: true }));
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, wake, { capture: true }));
    };
  }, []);

  function onTouchStart(e) {
    const t = e.touches[0];
    cancelAnimationFrame(raf.current);
    start.current = {
      x: t.clientX,
      y: t.clientY,
      time: Date.now(),
      dir: null,
      base: pos.current,
      dx: 0,
    };
  }

  function onTouchMove(e) {
    const s = start.current;
    if (!s) return;
    const t = e.touches[0];
    const dx = t.clientX - s.x;
    const dy = t.clientY - s.y;

    if (!s.dir && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      s.dir = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (s.dir !== "x") return;

    s.dx = dx;
    let p = s.base - dx / window.innerWidth;
    if (p < 0) p = p / 3;
    if (p > last) p = last + (p - last) / 3;
    pos.current = p;
    render();
  }

  function onTouchEnd() {
    const s = start.current;
    start.current = null;
    if (!s || s.dir !== "x") return;

    const base = Math.round(s.base);
    const quick = Date.now() - s.time < 300;
    const farEnough = Math.abs(s.dx) > window.innerWidth * 0.2;
    let target = base;
    if (farEnough || (quick && Math.abs(s.dx) > 30)) {
      target = base + (s.dx < 0 ? 1 : -1);
    }
    goTo(target);
  }

  return (
    <div className="app">
      <ParticlesBackground />
        <Loader />
      <nav className={showMenu ? "" : "hidden"}>
        {pages.map((page, i) => (
          <button
            key={page}
            onClick={() => goTo(i)}
            className={current === i ? "active" : ""}
          >
            {page}
          </button>
        ))}
      </nav>

      <div
        className="viewport"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
      >
        <div className="track" ref={trackRef}>
          <section className="page">
            <h1>{info.name}</h1>
            <h2>{info.title}</h2>
            <p>{info.intro}</p>
            <TypewriterQuote /> 
          </section>

          <section className="page">
            <div className="about">
              <img className="about-photo" src={info.photo} alt={info.name} />
              <div className="about-text">
                <h1>About Me</h1>
                {info.about.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
            </div>
          </section>

          <section className="page">
            <h1>Works</h1>
            <div className="works-list">
              {info.works.map((work) => (
                <div className="work" key={work.title}>
                  <img src={work.image} alt={work.title} />
                  <h3>{work.title}</h3>
                  <p>{work.description}</p>
                  <a href={work.link} target="_blank" rel="noreferrer">
                    View project
                  </a>
                </div>
              ))}
            </div>
          </section>

          <Contact info={info} />
        </div>
      </div>
    </div>
  );
}
