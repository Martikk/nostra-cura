import { Link, useLocation } from "react-router-dom";
import { scrollToSection } from "../hooks/useHashScroll";
import { useId, useRef, useState } from "react";
import "./SectionCarousel.css";

export type CarouselSlide = {
 title?: string; lead?: string; text?: string; image?: string; imageAlt?: string;
 quote?: boolean; action?: { label: string; href: string };
};
function Chevron({ back = false }: { back?: boolean }) {
 return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d={back ? "m15 5-7 7 7 7" : "m9 5 7 7-7 7"} /></svg>;
}
const trim = (path: string) => path.replace(/\/+$/, "") || "/";
export function ActionChevron({ direction = "right" }: { direction?: "right" | "down" | "left" }) {
 return <svg className={"action-chevron action-chevron--" + direction} viewBox="0 0 12 8" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m1 1.5 5 5 5-5" /></svg>;
}
export function CardAction({ action, secondary = false, direction = "right" }: { action: NonNullable<CarouselSlide["action"]>; secondary?: boolean; direction?: "right" | "down" | "left" }) {
 const { pathname } = useLocation();
 const className = "nc-action" + (secondary ? " nc-action--secondary" : "");
 const label = <>{action.label}{secondary && <ActionChevron direction={direction} />}</>;
 if (!action.href.startsWith("/")) return <a className={className} href={action.href}>{label}</a>;
 const [path, hash] = action.href.split("#");
 // Client-side navigation keeps the visitor inside the chosen division without a reload.
 return <Link className={className} to={action.href} onClick={() => { if (hash && trim(path) === trim(pathname)) scrollToSection(hash); }}>{label}</Link>;
}
export default function SectionCarousel({ id, title, slides }: {
 id: string; title: string; slides: CarouselSlide[];
}) {
 const [index, setIndex] = useState(0);
 const stageRef = useRef<HTMLDivElement>(null);
 const requestedIndex = useRef(0);
 const uid = useId();
 const pointer = useRef<{x:number;y:number} | null>(null);
 const change = (next: number) => {
   const target = (next + slides.length) % slides.length;
   requestedIndex.current = target;
   setIndex(target);
 };

 return <section id={id} className="nc-section" aria-labelledby={`${uid}-heading`}>
  <h2 id={`${uid}-heading`} className="nc-section__title">{title}</h2>
  <div className="nc-carousel" role="group" aria-roledescription="carousel" aria-label={title} tabIndex={0}
   onKeyDown={e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault(); const dir = e.key === "ArrowRight" ? 1 : -1; change(requestedIndex.current + dir);
   }}>
   <div className="nc-stage" ref={stageRef}
    onPointerDown={e => {
     if ((e.target as Element).closest("a,button") || (e.pointerType === "mouse" && e.button !== 0)) return;
     pointer.current = {x:e.clientX,y:e.clientY}; e.currentTarget.setPointerCapture(e.pointerId);
    }}
    onPointerCancel={() => {pointer.current = null;}}
    onPointerUp={e => {
     const start=pointer.current; pointer.current=null; if (!start) return;
     const dx=e.clientX-start.x,dy=e.clientY-start.y;
     if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5) { const dir=dx<0?1:-1; change(requestedIndex.current+dir); }
    }}>
    {slides.map((slide,i) => <div key={i} id={`${uid}-slide-${i}`} className="nc-card" data-active={index===i}
     aria-hidden={index!==i} inert={index!==i} role="group" aria-roledescription="slide" aria-label={`${i+1} of ${slides.length}`}>
     <div className={"nc-card__body"+(slide.image?" nc-card__body--portrait":"")}>
      {slide.image && <div className="nc-card__portrait"><img src={slide.image} alt={slide.imageAlt ?? ""} width="400" height="600" loading="lazy" decoding="async" draggable={false} /></div>}
      <div className="nc-card__copy">
       {slide.title && <h3 className="nc-card__title">{slide.title}</h3>}
       {slide.lead && <p className="nc-card__lead">{slide.lead}</p>}
       {slide.quote && <div className="nc-card__stars" aria-hidden="true">{Array.from({length:5},(_,n)=><img key={n} src="https://res.cloudinary.com/dzytbkc5l/image/upload/v1760976788/liam/2sp6am4qncmf05qzut_fmmlir.svg" alt="" width="20" height="20" />)}</div>}
       {slide.image && slide.action && <div className="nc-card__action"><CardAction action={slide.action} /></div>}
       {slide.text && <div className={"nc-card__text"+(slide.quote?" nc-card__text--quote":"")}>{slide.text.split("\n\n").map(text=><p key={text}>{text}</p>)}</div>}
      </div>
     </div>
     {!slide.image && slide.action && <div className="nc-card__action"><CardAction action={slide.action} /></div>}
    </div>)}
   </div>
   <div className="nc-controls">
    <button className="nc-arrow" type="button" aria-label={`Previous ${title.toLowerCase()} slide`} onClick={()=>change(requestedIndex.current-1)}><Chevron back /></button>
    <div className="nc-dots" role="group" aria-label="Choose a slide">{slides.map((slide,i)=><button key={i} type="button" className="nc-dot" aria-label={`Show ${slide.title ?? `story ${i+1}`}`} aria-pressed={index===i} aria-controls={`${uid}-slide-${i}`} onClick={()=>change(i)} />)}</div>
    <button className="nc-arrow" type="button" aria-label={`Next ${title.toLowerCase()} slide`} onClick={()=>change(requestedIndex.current+1)}><Chevron /></button>
   </div>
   <span className="nc-sr" aria-live="polite" aria-atomic="true">{slides[index]?.title ?? `Story ${index+1}`} — {index+1} of {slides.length}</span>
  </div>
 </section>;
}
