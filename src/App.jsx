import { useState, useRef, useEffect } from "react";
import ParticlesBackground from "./ParticlesBackground";
import profile from "./assets/profile.webp";
import proj1 from "./assets/proj1.jpg";
import proj2 from "./assets/proj2.jpg";
import proj3 from "./assets/proj3.jpg";
import "./App.css";
import Contact from "./Contact";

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

export default function App() {
  const [current, setCurrent] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef(null);
  const last = pages.length - 1;
  const [showMenu, setShowMenu] = useState(true);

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
    start.current = { x: t.clientX, y: t.clientY, time: Date.now(), dir: null };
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

    const atEdge = (current === 0 && dx > 0) || (current === last && dx < 0);
    setDragging(true);
    setDragX(atEdge ? dx / 3 : dx);
  }

  function onTouchEnd() {
    const s = start.current;
    start.current = null;
    if (s && s.dir === "x") {
      const quick = Date.now() - s.time < 300;
      const farEnough = Math.abs(dragX) > window.innerWidth * 0.2;
      if (dragX < 0 && (farEnough || (quick && dragX < -30))) {
        setCurrent(Math.min(current + 1, last));
      } else if (dragX > 0 && (farEnough || (quick && dragX > 30))) {
        setCurrent(Math.max(current - 1, 0));
      }
    }
    setDragging(false);
    setDragX(0);
  }

  return (
    <div className="app">
      <ParticlesBackground />
      <nav className={showMenu ? "" : "hidden"}>
        {pages.map((page, i) => (
          <button
            key={page}
            onClick={() => setCurrent(i)}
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
        <div
          className="track"
          style={{
            transform: `translateX(calc(-${current * 100}% + ${dragX}px))`,
            transition: dragging ? "none" : undefined,
          }}
        >
          <section className="page">
            <h1>{info.name}</h1>
            <h2>{info.title}</h2>
            <p>{info.intro}</p>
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
