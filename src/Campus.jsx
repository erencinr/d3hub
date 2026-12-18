import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "@phosphor-icons/react/ArrowLeft";
import { ArrowRight } from "@phosphor-icons/react/ArrowRight";
import { ArrowUpRight } from "@phosphor-icons/react/ArrowUpRight";
import { Compass } from "@phosphor-icons/react/Compass";
import { Pause } from "@phosphor-icons/react/Pause";
import { Play } from "@phosphor-icons/react/Play";
import { Plus } from "@phosphor-icons/react/Plus";
import { X } from "@phosphor-icons/react/X";
import { River } from "./River";
import { Wind } from "./Wind";
import { Walkers } from "./Walkers";
import { LightPicker, SkyLight, Tower, useDaylight } from "./Daylight";
import { courses } from "./courses";

const places = [
  { name: "Kütüphane", x: 16, y: 35, topics: ["reading", "ideas"] },
  { name: "Dijital Atölye", x: 35, y: 35, topics: ["ai", "digital"] },
  { name: "Öğretmen Akademisi", x: 56, y: 26, topics: ["classroom", "planning"] },
  { name: "Gözlemevi", x: 82, y: 31, topics: ["stem", "assessment"] },
];
const base = import.meta.env.BASE_URL;

export function Campus({place, visit, select, blocked}) {
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const explore = useRef(null);
  const start = useRef(null);
  const swiped = useRef(false);
  const tour = useRef(null);
  const origin = useRef(null);
  const current = places[place];
  const light = useDaylight();
  function depth(event) {
    if (event.pointerType !== "mouse" || paused || blocked || current) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const reset = event.type === "pointerleave";
    el.style.setProperty("--dx", reset ? 0 : 2*(event.clientX-rect.left)/rect.width-1);
    el.style.setProperty("--dy", reset ? 0 : 2*(event.clientY-rect.top)/rect.height-1);
  }
  const step = delta => visit((place + delta + places.length) % places.length);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setPaused(motion.matches);
    motion.addEventListener("change", change);
    return () => motion.removeEventListener("change", change);
  }, []);

  function enter(index, trigger) {
    origin.current = trigger;
    visit(index);
  }
  useEffect(() => {
    if (current) tour.current.focus({preventScroll:true});
    else if (origin.current) {
      (origin.current.isConnected ? origin.current : explore.current)?.focus({preventScroll:true});
      origin.current = null;
    }
  }, [current]);

  function handleSwipe(event) {
    if (start.current === null) return;
    const dx = event.clientX - start.current;
    start.current = null;
    if (Math.abs(dx) < 40) return;
    swiped.current = true;
    if (current) step(dx < 0 ? 1 : -1);
    else enter(dx < 0 ? 3 : 0, explore.current);
  }

  return (
    <section className="campus" aria-label="Kampüs haritası" data-tour={!!current} data-paused={paused || blocked}
      style={light.style} data-dark={light.dark} onPointerMove={depth} onPointerLeave={depth}>
      <img className="sky" alt="" src={base + "campus/sky.webp"}/>
      <SkyLight/>
      <img className="balloon" alt="" src={base + "campus/balloon.webp"}/>
      <svg className="birds" aria-hidden="true" viewBox="0 0 170 88" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M4 64Q15 60 22 71Q26 58 37 55"/>
        <path d="M72 27Q83 29 88 38Q97 28 110 30"/>
        <path d="M136 7Q145 6 151 13Q154 4 163 3"/>
      </svg>
      <div className="campus-title">
        <p>Öğretmenler için eğitim platformu</p>
        <h1>Bugün öğren, <span>yarın sınıfta uygula.</span></h1>
      </div>
      <div className="stage" onPointerDown={event => {
        swiped.current = false;
        start.current = event.clientX;
        event.target.setPointerCapture(event.pointerId);
      }} onPointerUp={handleSwipe} onPointerCancel={() => start.current = null}>
        <div className="island" style={current ? {
          "--x": (50-current.x)+"%", "--y": (50-current.y)+"%"
        } : undefined}>
          <div className="float">
            <img className="model" alt="Bulutların üzerinde yüzen öğretmen eğitim kampüsü" src={base + "campus/island.webp"} draggable="false" fetchPriority="high"/>
            <River paused={paused || blocked}/>
            <Wind/>
            <Tower time={light.time}/>
            <Walkers paused={paused || blocked}/>
            {places.map((item,index) => (
              <button className="pin" key={item.name} style={{left:item.x+"%", top:item.y+"%"}}
                aria-label={item.name} disabled={!!current} onClick={event=>{ if (!event.detail || !swiped.current) enter(index,event.currentTarget); }}>
                <span className="pin-icon"><Plus weight="bold"/></span>
                <span className="pin-name">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {!current && <LightPicker light={light}/>}
      <button className="motion" aria-label={paused ? "Hareketi başlat" : "Hareketi duraklat"} onClick={()=>setPaused(!paused)}>
        {paused ? <Play weight="fill"/> : <Pause weight="fill"/>}
      </button>
      {!current ? <button ref={explore} className="explore" onClick={event=>enter(0,event.currentTarget)}>
        <Compass weight="regular"/> Kampüsü keşfet
      </button> :
        <section className="tour" ref={tour} tabIndex={-1} aria-label={current.name} onKeyDown={event=>{
          if (blocked) return;
          if (event.key==="Escape") visit(null);
          if (event.key==="ArrowLeft") step(-1);
          if (event.key==="ArrowRight") step(1);
        }}>
          <div className="tour-top">
            <button aria-label="Önceki durak" onClick={()=>step(-1)}><ArrowLeft/></button>
            <h2 aria-live="polite">{current.name}</h2>
            <button aria-label="Sonraki durak" onClick={()=>step(1)}><ArrowRight/></button>
            <button className="leave" aria-label="Haritaya dön" onClick={()=>visit(null)}><X/></button>
          </div>
          {current.topics.map(id=>{
            const course=courses.find(c=>c.id===id);
            const Icon=course.icons[0];
            return <button className="course" key={id} onClick={()=>select(course)}>
              <Icon/>{course.name}<ArrowUpRight/>
            </button>;
          })}
        </section>}
    </section>
  );
}
