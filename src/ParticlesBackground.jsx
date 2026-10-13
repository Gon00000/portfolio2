import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

/* EDIT THE PARTICLES HERE
   - background color:  background.color.value
   - how many dots:     particles.number.value
   - dot / line color:  particles.color.value and particles.links.color
   - speed:             particles.move.speed
*/
const options = {
  fullScreen: { enable: false }, // App.css puts the particles behind your page
  background: { color: { value: "#0b1e35" } }, // dark blue
  fpsLimit: 60,
  detectRetina: true,
  particles: {
    // fewer dots on phones, more on PC
    number: { value: window.innerWidth < 700 ? 45 : 90, density: { enable: false } },
    color: { value: "#ffffff" },
    links: { enable: true, color: "#ffffff", distance: 150, opacity: 0.35, width: 1 },
    move: { enable: true, speed: 1, outModes: { default: "out" } },
    opacity: { value: 0.5 },
    size: { value: { min: 1, max: 3 } },
  },
  interactivity: {
    detectsOn: "window",
    events: {
      onHover: { enable: true, mode: "grab" },
      onClick: { enable: true, mode: "push" },
    },
    modes: {
      grab: { distance: 160, links: { opacity: 0.7 } },
      push: { quantity: 3 },
    },
  },
};

export default function ParticlesBackground() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine); // this line is required, nothing draws without it
    }).then(() => setReady(true));
  }, []);

  if (!ready) return null;
  return <Particles id="tsparticles" options={options} />;
}
