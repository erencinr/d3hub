import { useEffect, useState } from "react";
import { Moon } from "@phosphor-icons/react/Moon";
import { Sun } from "@phosphor-icons/react/Sun";
import "./daylight.css";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Istanbul", hourCycle: "h23", hour: "2-digit", minute: "2-digit"
});
const phases = { auto:"Otomatik", dawn:"Sabah", day:"Gündüz", dusk:"Gün batımı", night:"Gece" };
const previews = { dawn:7, day:12, dusk:18, night:23 };
const fade = (hour, peak, duration) => Math.max(0, 1 - Math.abs(hour-peak)/duration);

export function useDaylight() {
  const [time,setTime] = useState(() => formatter.format());
  const [phase,setPhase] = useState("auto");
  useEffect(() => {
    let timer;
    function sync() {
      clearTimeout(timer);
      setTime(formatter.format());
      timer = setTimeout(sync, 60010 - Date.now()%60000);
    }
    sync();
    document.addEventListener("visibilitychange",sync);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange",sync);
    };
  }, []);
  const [h,m] = time.split(":").map(Number);
  const hour = previews[phase] ?? h+m/60;
  const night = Math.min(1,Math.max(0,(7-hour)/2,(hour-18)/2));
  const style = { "--night":night, "--dawn":fade(hour,7,2), "--dusk":fade(hour,18,2.5) };
  return { time, phase, setPhase, style, dark:night>=.5 };
}

export function LightPicker({light}) {
  const Icon = light.dark ? Moon : Sun;
  return <label className="daylight" title={phases[light.phase]}>
    <Icon weight="bold"/><span>{light.time}</span>
    <select aria-label="Kampüs ışığı" value={light.phase} onChange={e=>light.setPhase(e.target.value)}>
      {Object.entries(phases).map(([id,name])=><option key={id} value={id}>{name}</option>)}
    </select>
  </label>;
}

const stars = Array.from({length:110},(_,i)=>(
  <circle key={i} cx={(i*571)%1500} cy={(i*i*43+71*i)%520} r={.7+i%4*.35} opacity={.28+i%6*.12}/>
));

export function SkyLight() {
  return <>
    <div className="tint" aria-hidden="true"/>
    <svg className="stars" viewBox="0 0 1500 800" preserveAspectRatio="xMidYMin slice" fill="white" aria-hidden="true">{stars}</svg>
    <div className="moon" aria-hidden="true"/>
  </>;
}

const lamps = [[925,340],[1005,340],[1083,341],[825,498],[856,487],[1022,489],[1046,496]];
const windows = [[792,288],[824,288],[854,289],[1155,287],[1189,287],[1224,287],[1154,347],[886,240],[918,240]];

export function Tower({time}) {
  const [hour,minute] = time.split(":").map(Number);
  return <svg className="lighting" viewBox="0 0 1774 887" aria-hidden="true">
    <defs>
      <radialGradient id="lamp">
        <stop stopColor="#ffdc75" stopOpacity=".94"/>
        <stop offset="1" stopColor="#ff8d22" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id="pane" x2="0" y2="1">
        <stop stopColor="#ff9e43"/><stop offset="1" stopColor="#fff498"/>
      </linearGradient>
    </defs>
    <g className="lamplight">
      {windows.map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>
        <circle cy="20" r="34" fill="url(#lamp)" opacity=".5"/>
        <path d="M-7 34V10Q-7 -6 7 10V34Z" fill="url(#pane)"/>
        <path d="M0 3V35M-8 12H8" stroke="#6c412d" strokeWidth="2"/>
      </g>)}
      <path fill="url(#pane)" opacity=".77" d="M965 298V279a41 40 0 0 1 82 0v19Z"/>
      <path stroke="#58312d" strokeWidth="3" d="M1005 240v58m-14 0v-55m28 0v55m14 0v-47m-56 0v47m-11-25h80m-80 14h80" opacity=".74"/>
      <g fill="url(#lamp)">
        <ellipse cx="372" cy="398" rx="99" ry="83"/>
        <ellipse cx="673" cy="374" rx="130" ry="76"/>
        <ellipse cx="1490" cy="407" rx="122" ry="54"/>
        <ellipse cx="1003" cy="396" rx="190" ry="60" opacity=".6"/>
        <circle cx="1070" cy="142" r="66"/>
      </g>
      {lamps.map(([x,y])=><g key={x}>
        <circle cx={x} cy={y} r={y>400?40:62} fill="url(#lamp)"/>
        <circle cx={x} cy={y} r="6" fill="#fffbd3"/>
      </g>)}
    </g>
    <g transform="translate(1070 141.5)" stroke="#291d28">
      <circle r="23" fill="#fff2d1" strokeWidth="4"/>
      {Array.from({length:12},(_,i)=><path key={i} transform={`rotate(${30*i})`} d="M0 -20v4" strokeWidth="2"/>)}
      <g strokeLinecap="round">
        <path transform={`rotate(${hour%12*30+minute*.5})`} d="M0 2V-11" strokeWidth="4"/>
        <path transform={`rotate(${minute*6})`} d="M0 3V-16" strokeWidth="3"/>
      </g>
    </g>
  </svg>;
}
