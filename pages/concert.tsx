import Head from "next/head";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { program } from "@/constants/concert";
import s from "@/styles/Concert.module.css";

const last = program.length - 1;
const isAct = (i: number) => i > 0 && i < last;
const number = (i: number) => String(i).padStart(2, "0");

function Spread({ index }: { index: number }) {
  const { title, group, story } = program[index];
  const finale = index === last;
  const src = finale ? "/concert/finale.webp" : "/concert/" + index + ".webp?v=2";
  return (
    <>
      <div className={s.paper}>
        <div className={s.ribbon} aria-hidden>★</div>
        <div className={s.label}>{isAct(index) ? "Номер " + number(index) : group}</div>
        <h1 className={index ? s.title : s.cover}>
          {index ? title : <>Мастерская<br/><em>игрушек</em></>}
        </h1>
        <div className={s.rule} aria-hidden>✦</div>
        {isAct(index) && (
          <div className={s.group}>{group.replace(" (", "\n(")}</div>
        )}
        <div key={index} className={finale ? `${s.description} ${s.letter}` : index ? s.description : undefined}>
          {story.map(line => <p key={line}>{line}</p>)}
        </div>
        <div className={s.signature}>
          {finale ? "С любовью, Мастерская игрушек ЛиМи" : index ? number(index) : "Школа-студия ЛиМи"}
        </div>
      </div>
      <div className={s.art}>
        <Image src={src} alt={title} fill unoptimized loading="eager" />
      </div>
    </>
  );
}

export default function Concert() {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const touch = useRef<React.Touch>();
  const forward = previous === null || previous < index;

  function turn(target: number) {
    if (previous !== null || target === index || target < 0 || target > last) return;
    if (window.scrollY > 0) window.scrollTo(0, 0);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPrevious(index);
    setIndex(target);
  }

  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (menu.current?.open || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight") turn(index + 1);
      if (event.key === "ArrowLeft") turn(index - 1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  return (
    <section className={s.stage} lang="ru">
      <Head>
        <title>Мастерская игрушек | Открытый урок ЛиМи</title>
        <meta name="description" content="Новогодняя программа открытого урока школы-студии ЛиМи. 13 номеров о том, как оживают игрушки." />
      </Head>
      <div className={s.sky} aria-hidden>
        {Array.from({ length: 95 }, (_, i) => <i key={i} style={{
          left: (i * 37.51 % 100) + "%", top: (i * i * 7.13 % 100) + "%",
          animationDelay: -(i % 7) + "s",
        }}>{i % 5 === 0 ? "✦" : "•"}</i>)}
      </div>
      <div className={s.book}
        onTouchStart={e => { touch.current = e.touches[0]; }}
        onTouchEnd={e => {
          const start = touch.current;
          if (!start || e.touches.length) return;
          const dx = start.clientX - e.changedTouches[0].clientX;
          const dy = start.clientY - e.changedTouches[0].clientY;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) turn(index + Math.sign(dx));
        }}>
        <div className={s.spread} aria-live="polite" aria-atomic="true">
          <Spread index={index} />
        </div>
        {previous !== null && (
          <div aria-hidden className={forward ? s.forward : s.backward}
            onAnimationEnd={e => { if (e.target === e.currentTarget) setPrevious(null); }}>
            <div className={s.old}><Spread index={previous} /></div>
            <div className={s.new}><Spread index={index} /></div>
          </div>
        )}
      </div>
      <nav className={s.controls} aria-label="Листать программу">
        <button disabled={!index} aria-label="Назад" onClick={() => turn(index - 1)}>←</button>
        <button className={s.contents} onClick={() => menu.current?.showModal()}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M2 5h2m3 0h11M2 10h2m3 0h11M2 15h2m3 0h11"/>
          </svg>
          Программа
        </button>
        <span>{isAct(index) ? number(index) + " / " + (last - 1) : index ? "Финал" : "Обложка"}</span>
        <button disabled={index === last} aria-label="Вперёд" onClick={() => turn(index + 1)}>→</button>
      </nav>
      <dialog className={s.menu} ref={menu} aria-label="Программа" onClick={e => {
        if (e.target === e.currentTarget) menu.current?.close();
      }}>
        <header>Программа<button aria-label="Закрыть" onClick={() => menu.current?.close()}>×</button></header>
        {program.map(({title, group}, i) => (
          <button key={title} aria-current={index === i} onClick={() => {
            menu.current?.close();
            turn(i);
          }}>
            <small>{isAct(i) ? number(i) : "✦"}</small>{i ? title : "Обложка"}<small>{i ? group : ""}</small>
          </button>
        ))}
      </dialog>
    </section>
  );
}
