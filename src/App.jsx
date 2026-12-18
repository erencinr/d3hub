import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/ArrowUpRight";
import { DotsNine } from "@phosphor-icons/react/DotsNine";
import { X } from "@phosphor-icons/react/X";
import { Guide } from "./Guide";
import { Campus } from "./Campus";
import { CourseDialog } from "./CourseDialog";

function Header({ select }) {
  const [menu, setMenu] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    if (!menu) return;
    function dismiss(event) {
      if (event.key === "Escape") {
        setMenu(false);
        toggle.current.focus();
      } else if (!header.current.contains(event.target)) {
        setMenu(false);
      }
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [menu]);

  function open(value) {
    if (menu) toggle.current.focus();
    setMenu(false);
    select(value);
  }
  return (
    <header ref={header} className="header">
      <button className="brand" onClick={() => open(null)} aria-label="d3hub ana sayfa">
        <img src={import.meta.env.BASE_URL + "brand/d3hub-wordmark.svg"} alt="d3hub" width="2043" height="560" />
      </button>
      <button className="catalog-link" onClick={() => open("all")}><DotsNine weight="bold"/>Tüm eğitimler</button>
      <button ref={toggle} className="menu-toggle" aria-controls="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
        Menü {menu ? <X weight="bold"/> : <span aria-hidden="true"/>}
      </button>
      <nav aria-label="Ana menü" id="menu" hidden={!menu}>
        <button onClick={() => open("all")}>Tüm eğitimler <ArrowUpRight/></button>
        <button onClick={() => open("school")}>Okullar için <ArrowUpRight/></button>
        <button onClick={() => open("plan")}>Program oluştur <ArrowUpRight/></button>
        <button onClick={() => open("about")}>Hakkımızda <ArrowUpRight/></button>
      </nav>
    </header>
  );
}

export function App() {
  const [selection, setSelection] = useState(null);
  const [place, setPlace] = useState(null);
  const close = () => setSelection(null);
  return (
    <main className="landing">
      <Header select={item => item ? setSelection(item) : setPlace(null)} />
      <Campus place={place} visit={setPlace} select={setSelection} blocked={!!selection} />
      {selection && (typeof selection === "object" || selection === "all" ?
        <CourseDialog course={selection === "all" ? null : selection} onSelect={setSelection} onClose={close} /> :
        <Guide mode={selection} select={setSelection} close={close} />)}
    </main>
  );
}
