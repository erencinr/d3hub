import { useEffect, useRef } from "react";

// Feet follow the paths in the original 1774px artwork, offset 360px down.
const walks = [
  { path: "M364 94 Q386 110 416 140 T536 170", shirt: "#fa6744", hair: "#49241c", speed: 43, offset: 2.4, rest: 3.7, bag: true },
  { path: "M678 56 Q686 78 716 87 Q775 104 726 119 L664 154", shirt: "#2871ba", hair: "#252334", speed: 32, offset: 5.6, rest: 2.6 },
  { path: "M816 166 Q925 103 1053 165", shirt: "#f7aa28", hair: "#33212a", speed: 46, offset: 3.1, rest: 1.8, bridge: true },
  { path: "M1105 159 C1151 201 1340 201 1430 174 L1494 163", shirt: "#239788", hair: "#422920", speed: 50, offset: 13, rest: 4.5, bag: true },
];

function Walker({ walk }) {
  return (
    <g clipPath={walk.bridge ? "url(#bridge-rail)" : undefined}>
      <path d={walk.path} fill="none"/>
      <g className="walker" style={{"--shirt":walk.shirt, "--hair":walk.hair}}>
        <ellipse cx="5" cy="-1" rx="15" ry="3.5" fill="#492b22" opacity=".25"/>
        <g className="body" strokeLinecap="round" strokeLinejoin="round">
          <g className="leg" stroke="#16223a" fill="none">
            <path d="M0 -33 V-18 L-1 -4" strokeWidth="7"/>
            <path d="M-2 -2 H4" strokeWidth="4"/>
          </g>
          <g className="leg" stroke="#354461" fill="none">
            <path d="M0 -33 V-18 L-1 -4" strokeWidth="7"/>
            <path d="M-2 -2 H4" strokeWidth="4" stroke="#201d2d"/>
          </g>
          <g className="upper">
            <g className="arm">
              <path d="M1 -51 L2 -39 L5 -31" fill="none" stroke="#bd7347" strokeWidth="5"/>
            </g>
            <path d="M-2 -61 L-2 -52 H4 V-60" fill="#b96239"/>
            <path d="M-8 -32 Q-10 -57 -3 -56 Q10 -57 8 -32Z" fill="var(--shirt)"/>
            <path d="M-8 -32 Q-10 -57 -3 -56 Q10 -57 8 -32Z" fill="url(#fold)"/>
            {walk.bag && <rect x="-12" y="-52" width="8" height="18" rx="3" fill="#9c4c23" stroke="#67371d"/>}
            <ellipse cx="1" cy="-63" rx="6.4" ry="7.5" fill="#edac76"/>
            <path d="M-5 -58 Q-12 -74 2 -72 Q7 -72 8 -66 Q3 -65 1 -67 L-1 -60Z" fill="var(--hair)"/>
            {walk.bag && <circle cx="-7" cy="-64" r="4" fill="var(--hair)"/>}
            <g className="arm" fill="none">
              <path d="M-3 -51 L-4 -39 L0 -30" stroke="#e79b63" strokeWidth="5"/>
              <path d="M-3 -51 L-4 -41" stroke="var(--shirt)" strokeWidth="6"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

function animate(actor, now) {
  const { walk, path, length, person, body, legs, arms, upper } = actor;
  const duration = length / walk.speed;
  const half = duration + walk.rest;
  const time = now + walk.offset;
  const elapsed = time % half;
  const direction = time % (2 * half) < half ? 1 : -1;
  const progress = Math.min(elapsed / duration, 1);
  const distance = direction === 1 ? progress * length : (1 - progress) * length;
  const {x,y} = path.getPointAtLength(distance);
  const ahead = path.getPointAtLength(Math.min(length, distance + 2));
  const behind = path.getPointAtLength(Math.max(0, distance - 2));
  // Shorter apparent steps when walking away from the viewer.
  const stride = Math.max(.35, (ahead.x - behind.x) / 4);
  const size = .7 + y * .0026;
  const moving = Math.max(0, Math.min(1, elapsed * 4, (duration - elapsed) * 4));
  const phase = progress * Math.round(length / 37) * Math.PI * 2;
  const swing = Math.sin(phase) * moving * stride;
  const facing = (ahead.x >= behind.x ? 1 : -1) * direction;
  person.setAttribute("transform", `translate(${x} ${y}) scale(${size})`);
  body.setAttribute("transform", `scale(${facing} 1)`);
  upper.setAttribute("transform", `translate(0 ${-1.6 * Math.abs(swing) + .45 * Math.sin(time * 3)})`);
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? 1 : -1;
    const lift = Math.max(0, -side * Math.cos(phase)) * moving * 3;
    legs[i].setAttribute("transform", `translate(0 ${-lift}) rotate(${side * swing * 17} 0 -33)`);
    arms[i].setAttribute("transform", `rotate(${-side * swing * 24} 0 -51)`);
  }
}

export function Walkers({paused}) {
  const layer = useRef(null);
  const time = useRef(0);
  useEffect(() => {
    const actors = Array.from(layer.current.querySelectorAll(".walker"), (person, i) => {
      const path = person.previousElementSibling;
      return {
        walk: walks[i], person, path, length: path.getTotalLength(),
        body: person.querySelector(".body"), upper: person.querySelector(".upper"),
        legs: person.querySelectorAll(".leg"), arms: person.querySelectorAll(".arm"),
      };
    });
    const paint = () => actors.forEach(actor => animate(actor, time.current));
    paint();
    if (paused) return;
    let last = performance.now();
    let frame;
    function update(now) {
      if (now - last >= 30) {
        time.current += Math.min(70, now - last) / 1000;
        last = now;
        paint();
      }
      frame = requestAnimationFrame(update);
    }
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  return (
    <svg ref={layer} className="walkers" viewBox="0 0 1774 220" aria-hidden="true">
      <defs>
        <linearGradient id="fold">
          <stop stopColor="#fff" stopOpacity=".45"/>
          <stop offset=".4" stopColor="#fff" stopOpacity="0"/>
          <stop offset="1" stopColor="#401515" stopOpacity=".35"/>
        </linearGradient>
        <clipPath id="bridge-rail">
          <path d="M760 0 H1100 V151 L1054 152 L1042 130 L1026 142 Q939 99 854 141 L840 130 L816 153 H760Z"/>
        </clipPath>
      </defs>
      {walks.map(walk => <Walker key={walk.path} walk={walk}/>)}
    </svg>
  );
}
