import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react/ArrowRight";
import { Pause } from "@phosphor-icons/react/Pause";
import { Play } from "@phosphor-icons/react/Play";
import { courses } from "./courses";
import { CourseDialog } from "./CourseDialog";

const cells = [...courses.slice(0, 4), null, ...courses.slice(4)];
const sequence = [1, 6, 2, 7, 3, 8, 4, 0, 5];
const turnIntervalMs = 1500;

function CubeGrid({ onSelect, dialogOpen }) {
  const grid = useRef(null);
  const turnIndex = useRef(0);
  const [turned, setTurned] = useState(() => cells.map(() => false));
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [visible, setVisible] = useState(false);

  function turn(index) {
    setTurned((faces) => faces.map((face, i) => i === index ? !face : face));
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(grid.current);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setPaused(motion.matches);
    motion.addEventListener("change", change);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", change);
    };
  }, []);

  useEffect(() => {
    if (paused || dialogOpen || !visible) return;
    function nextTurn() {
      if (!document.hidden) {
        turn(sequence[turnIndex.current]);
        turnIndex.current = (turnIndex.current + 1) % sequence.length;
      }
      timer = setTimeout(nextTurn, turnIntervalMs);
    }
    let timer = setTimeout(nextTurn, turnIntervalMs / 2);
    return () => clearTimeout(timer);
  }, [paused, dialogOpen, visible]);

  const ToggleIcon = paused ? Play : Pause;
  return (
    <div className="cube-grid" role="group" aria-label="Eğitim alanları" ref={grid}>
      {cells.map((course, index) => (
        <button
          key={course?.id ?? "brand"}
          className="tile"
          type="button"
          data-topic={course?.id ?? "brand"}
          data-turned={turned[index]}
          aria-label={course?.name ?? (paused ? "Küpleri döndür" : "Küp hareketini duraklat")}
          aria-haspopup={course ? "dialog" : undefined}
          onPointerEnter={(event) => {
            if (course && !paused && event.pointerType === "mouse") turn(index);
          }}
          onClick={() => course ? onSelect(course) : setPaused(!paused)}
        >
          <span className="cube" aria-hidden="true">
            {[0, 1].map((face) => {
              const Icon = course?.icons[face];
              return (
                <span className="face" key={face}>
                  {Icon ? <Icon weight="light" /> : <img src={`${import.meta.env.BASE_URL}brand/d3hub-wordmark.svg`} alt="" className="brand-word" />}
                </span>
              );
            })}
          </span>
          {!course && <ToggleIcon aria-hidden="true" className="toggle-icon" weight="fill" />}
        </button>
      ))}
    </div>
  );
}

export function App() {
  const [selection, setSelection] = useState(null);
  return (
    <>
      <div className="landing">
        <header className="brand">
          <img src={`${import.meta.env.BASE_URL}brand/d3hub-wordmark.svg`} alt="d3hub" width="2043" height="560" />
        </header>
        <main className="hero">
          <div className="intro">
            <p className="eyebrow">Öğretmenler için eğitim platformu</p>
            <h1>Bugün öğren,<br />yarın sınıfta<br />uygula.</h1>
            <button className="explore" type="button" aria-haspopup="dialog" onClick={() => setSelection("all")}>
              Eğitimleri keşfet
              <ArrowRight weight="bold" aria-hidden="true" />
            </button>
          </div>
          <CubeGrid onSelect={setSelection} dialogOpen={selection !== null} />
        </main>
      </div>
      {selection && (
        <CourseDialog
          course={selection === "all" ? null : selection}
          onSelect={setSelection}
          onClose={() => setSelection(null)}
        />
      )}
    </>
  );
}
