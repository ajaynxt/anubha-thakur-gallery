/* Site motion. Elements stay visible without JavaScript: nothing is hidden in CSS. */
(()=>{"use strict";
if(!("IntersectionObserver" in window)||!Element.prototype.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const bar=document.createElement("div");bar.className="mp-progress";bar.setAttribute("aria-hidden","true");document.body.append(bar);
const EASE="cubic-bezier(.2,.7,.2,1)",small=innerWidth<720;
/* The hero count rises once. The real number stays in the HTML. */
const stat=document.querySelector(".hero-work-stats strong"),node=stat&&stat.firstChild,goal=node&&node.nodeType===3?parseInt(node.data,10):0;
if(goal>0){const width=stat.getBoundingClientRect().width,t0=performance.now()+450;stat.style.minWidth=width+"px";
 const tick=now=>{const p=Math.min(1,Math.max(0,(now-t0)/1500));node.data=String(Math.round(goal*(1-Math.pow(1-p,4))));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
/* A single gold light passes over the portrait, like a ring light. */
const frame=document.querySelector(".hero-portrait-frame");
if(frame){const s=document.createElement("span");s.className="mp-light";s.setAttribute("aria-hidden","true");frame.append(s);
 s.animate([{translate:"-130% 0"},{translate:"130% 0"}],{duration:1900,delay:900,easing:"cubic-bezier(.45,0,.2,1)",fill:"both"}).finished.then(()=>s.remove(),()=>{})}
/* Headings are uncovered line by line; sections keep their existing scroll choreography. */
const io=new IntersectionObserver(list=>{for(const e of list){if(!e.isIntersecting)continue;io.unobserve(e.target);if(e.boundingClientRect.top<innerHeight*.35)continue;
 e.target.animate([{clipPath:"inset(0 -5% 100% -5%)",translate:"0 .35em"},{clipPath:"inset(-10% -5% -20% -5%)",translate:"0 0"}],{duration:small?680:900,easing:EASE,fill:"backwards"})}},{rootMargin:"0px 0px -3% 0px"});
for(const el of document.querySelectorAll("main h2,main h2 em"))if(!el.closest("dialog,.lightbox")&&(el.tagName==="EM"?getComputedStyle(el).display!=="inline":true)&&el.getBoundingClientRect().top>innerHeight)io.observe(el);
})();
