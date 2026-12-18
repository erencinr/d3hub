import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react/ArrowRight";
import { X } from "@phosphor-icons/react/X";
import { courses } from "./courses";

const plans = [
  ["Sınıfta katılımı artırmak", "classroom", "ideas", "assessment"],
  ["Teknolojiyi derse katmak", "ai", "digital", "stem"],
  ["Öğrenmeyi takip etmek", "planning", "reading", "assessment"],
];

function Planner({select}) {
  const [goal, setGoal] = useState(null);
  const path = goal?.slice(1).map(id => courses.find(item => item.id === id));
  const download = () => {
    const text = [goal[0], ...path.map((item,i) =>
      [`${i+1}. Hafta — ${item.title}`, item.summary, ...item.steps.map((step,j) => `${j+1}. ${step}`)].join("\n")
    )].join("\n\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], {type:"text/plain;charset=utf-8"}));
    link.download = "d3hub-program.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  return <>
    <h2 id="guide-title">{goal ? goal[0] : "Hedefin ne?"}</h2>
    <p className="summary">{goal ? "Her hafta bir etkinlik dene. Hafta sonunda öğrencilerinin verdiği tepkileri not et." : "Önceliğini seç, üç haftalık bir uygulama programı oluşturalım."}</p>
    <div className="catalog paths">
      {goal ? path.map((item,i) =>
        <button key={item.id} onClick={() => select(item)}>{i+1}. hafta · {item.name}<ArrowRight/></button>
      ) : plans.map(option =>
        <button key={option[0]} onClick={() => setGoal(option)}>{option[0]}<ArrowRight/></button>
      )}
    </div>
    {goal && <div className="actions"><button className="copy" onClick={download}>Programı indir</button>
      <button onClick={() => setGoal(null)}>Hedefi değiştir</button></div>}
  </>;
}

export function Guide({mode, select, close}) {
  const dialog = useRef(null);
  useLayoutEffect(() => {
    const panel = dialog.current;
    panel.showModal();
    return () => panel.close();
  }, []);
  return <dialog ref={dialog} aria-labelledby="guide-title" onCancel={close} onClick={e => {if(e.target===dialog.current) close();}}>
    <div className="panel guide">
      <div className="panel-top">
        <img src={import.meta.env.BASE_URL+"brand/d3hub-wordmark.svg"} width="92" alt="d3hub" />
        <button className="close" aria-label="Kapat" onClick={close}><X weight="bold"/></button>
      </div>
      {mode === "plan" && <Planner select={select}/>}

      {mode === "school" && <>
        <h2 id="guide-title">Okulunuzda ortak bir hedef belirleyin.</h2>
        <p className="summary">Bir sonraki zümre toplantısında üç haftalık bir öğretmen gelişim programı başlatabilirsiniz.</p>
        <ol>
          <li>Öğretmenlerle sınıflarda sık karşılaşılan bir güçlüğü seçin. Örneğin, derse katılımın az olması.</li>
          <li>Hedefe uygun programı indirip ekiple paylaşın. Her öğretmen haftanın etkinliğini kendi branşına uyarlasın.</li>
          <li>Üç hafta sonra öğrenci çalışmalarını birlikte inceleyin. Hangi yöntemi okul genelinde sürdürmek istediğinize karar verin.</li>
        </ol>
        <button className="copy" onClick={() => select("plan")}>Program oluştur <ArrowRight/></button>
      </>}
      {mode === "about" && <>
        <h2 id="guide-title">Öğretmenlerle, sınıfın içinden.</h2>
        <p className="summary">d3hub, öğretmenler ve okullar için uygulamalı mesleki gelişim eğitimleri hazırlıyor. Her eğitimde sınıfta karşılaşılan somut bir sorudan yola çıkıyoruz.</p>
        <p className="summary">Ders tasarımından yapay zekâya uzanan sekiz alanda, kendi dersine uyarlayabileceğin etkinlikler bulabilir, okulundaki meslektaşlarınla ortak bir program oluşturabilirsin.</p>
        <button className="copy" onClick={() => select("all")}>Eğitimlere göz at <ArrowRight/></button>
      </>}
    </div>
  </dialog>;
}
