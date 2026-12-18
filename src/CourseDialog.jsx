import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft } from "@phosphor-icons/react/ArrowLeft";
import { ArrowRight } from "@phosphor-icons/react/ArrowRight";
import { Check } from "@phosphor-icons/react/Check";
import { Copy } from "@phosphor-icons/react/Copy";
import { X } from "@phosphor-icons/react/X";
import { courses } from "./courses";
import "./dialog.css";

function Activity({ course }) {
  const [status, setStatus] = useState("idle");
  const content = useRef(null);

  async function copyActivity() {
    const text = [course.title, course.summary, ...course.steps.map((step, i) => (i + 1) + ". " + step)].join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      window.getSelection().selectAllChildren(content.current);
      setStatus("selected");
    }
  }

  return (
    <article>
      <div ref={content}>
        <h2 id="dialog-heading" tabIndex={-1}>{course.title}</h2>
        <p className="summary">{course.summary}</p>
        <ol>
          {course.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </div>
      <button className="copy" type="button" onClick={copyActivity} aria-live="polite">
        {status === "copied" ?
          <><Check weight="bold" aria-hidden="true" /> Etkinlik kopyalandı</> :
          <><Copy weight="bold" aria-hidden="true" /> Etkinliği kopyala</>}
      </button>
      {status === "selected" && <p role="status">Metin seçildi. Cihazının kopyala komutunu kullanabilirsin.</p>}
    </article>
  );
}

export function CourseDialog({ course, onSelect, onClose }) {
  const dialog = useRef(null);
  const TopicIcon = course?.icons[0];

  // Close before React removes the dialog so the browser restores focus.
  useLayoutEffect(() => {
    const panel = dialog.current;
    panel.showModal();
    return () => panel.close();
  }, []);

  useLayoutEffect(() => {
    dialog.current.scrollTop = 0;
    dialog.current.querySelector("h2").focus({ preventScroll: true });
  }, [course]);

  return (
    <dialog ref={dialog} aria-labelledby="dialog-heading" onCancel={onClose}
      onClick={(e) => { if (e.target === dialog.current) onClose(); }}>
      <div className="panel">
        <div className="panel-top">
          {course && (
            <button type="button" className="back" onClick={() => onSelect("all")}>
              <ArrowLeft weight="bold" aria-hidden="true" /> Tüm eğitimler
            </button>
          )}
          <button type="button" className="close" aria-label="Kapat" onClick={onClose}>
            <X weight="bold" aria-hidden="true" />
          </button>
        </div>
        {course ? (
          <div>
            <p className="topic-label"><TopicIcon aria-hidden="true" weight="light" /> {course.name}</p>
            <Activity course={course} />
          </div>
        ) : (
          <>
            <h2 id="dialog-heading" tabIndex={-1}>Eğitimleri keşfet</h2>
            <p className="summary">Bir konu seç ve sınıfında deneyebileceğin etkinliğe göz at.</p>
            <div className="catalog">
              {courses.map((item) => {
                const Icon = item.icons[0];
                return (
                  <button key={item.id} type="button" onClick={() => onSelect(item)}>
                    <Icon aria-hidden="true" weight="light" />
                    {item.name}
                    <ArrowRight aria-hidden="true" weight="bold" />
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
