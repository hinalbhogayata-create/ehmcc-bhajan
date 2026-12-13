// hand-drawn SVG instruments (original artwork)
const INST={
tabla:`<svg viewBox="0 0 120 100"><defs><linearGradient id="tw" x1="0" x2="1"><stop offset="0" stop-color="#7a3b12"/><stop offset=".5" stop-color="#b8692a"/><stop offset="1" stop-color="#6a300c"/></linearGradient><linearGradient id="tb" x1="0" x2="1"><stop offset="0" stop-color="#8d8f96"/><stop offset=".5" stop-color="#e2e4ea"/><stop offset="1" stop-color="#7c7e85"/></linearGradient></defs>
<path d="M8 40 Q6 92 30 94 Q54 92 52 40Z" fill="url(#tw)"/><g stroke="#e9c79a" stroke-width="1.6" opacity=".8"><path d="M10 44 L22 92M18 42 L28 94M30 41 L30 94M42 42 L34 94M50 44 L40 92"/></g><ellipse cx="30" cy="40" rx="22" ry="7" fill="#f3e3c6" stroke="#5a2a0b" stroke-width="2"/><ellipse cx="30" cy="40" rx="8" ry="3" fill="#2a2a2e"/>
<path d="M58 34 Q50 92 85 95 Q120 92 112 34Z" fill="url(#tb)"/><ellipse cx="85" cy="34" rx="27" ry="9" fill="#f3e3c6" stroke="#55575d" stroke-width="2"/><ellipse cx="85" cy="34" rx="11" ry="4" fill="#2a2a2e"/><g stroke="#a85a1c" stroke-width="1.6" opacity=".9"><path d="M62 40 L74 94M72 41 L80 95M85 42 L85 95M98 41 L90 95M108 40 L96 94"/></g></svg>`,
harmonium:`<svg viewBox="0 0 130 90"><defs><linearGradient id="hw" y1="0" y2="1" x1="0" x2="0"><stop offset="0" stop-color="#b5652a"/><stop offset="1" stop-color="#6b3210"/></linearGradient></defs>
<rect x="6" y="30" width="118" height="52" rx="6" fill="url(#hw)" stroke="#4a2008" stroke-width="2"/><path d="M10 30 L22 8 H120 L124 30Z" fill="#d9a066" stroke="#4a2008" stroke-width="2"/><g fill="#f6b93b"><circle cx="20" cy="70" r="3"/><circle cx="34" cy="70" r="3"/><circle cx="48" cy="70" r="3"/></g>
<rect x="14" y="36" width="102" height="22" rx="2" fill="#fffaf0" stroke="#4a2008"/><g stroke="#4a2008" stroke-width="1">${Array.from({length:16},(_,i)=>`<line x1="${14+i*6.4}" y1="36" x2="${14+i*6.4}" y2="58"/>`).join('')}</g><g fill="#1d1d1f">${[0,1,3,4,5,7,8,10,11,12,14].map(i=>`<rect x="${18.2+i*6.4}" y="36" width="4" height="13"/>`).join('')}</g>
<g stroke="#e9c79a" stroke-width="1.4" fill="none"><path d="M66 64 h50 M66 70 h50 M66 76 h50"/></g></svg>`,
bansuri:`<svg viewBox="0 0 160 40"><defs><linearGradient id="bf" y1="0" y2="1" x1="0" x2="0"><stop offset="0" stop-color="#f0c27a"/><stop offset=".5" stop-color="#c98a3c"/><stop offset="1" stop-color="#8a5416"/></linearGradient></defs>
<rect x="6" y="14" width="148" height="12" rx="6" fill="url(#bf)" stroke="#6a3c0c" stroke-width="1.5"/><g fill="#3a1c04"><circle cx="24" cy="20" r="2.6"/>${[70,84,98,112,126,140].map(x=>`<circle cx="${x}" cy="20" r="2.4"/>`).join('')}</g><g fill="#c2410c"><rect x="40" y="13" width="5" height="14" rx="1"/><rect x="50" y="13" width="3" height="14" rx="1"/></g>
<path d="M44 27 q-4 8 -10 10 M48 27 q0 8 -3 12" stroke="#c2410c" stroke-width="2" fill="none"/><circle cx="34" cy="37" r="2.5" fill="#f6b93b"/></svg>`,
manjira:`<svg viewBox="0 0 120 80"><defs><radialGradient id="mj" cx=".4" cy=".35"><stop offset="0" stop-color="#fff2b0"/><stop offset=".55" stop-color="#e2a92c"/><stop offset="1" stop-color="#9a6a10"/></radialGradient></defs>
<path d="M60 10 Q40 4 36 22 M60 10 Q80 4 84 22" stroke="#c2410c" stroke-width="3" fill="none"/><circle cx="60" cy="10" r="4" fill="#c2410c"/>
<ellipse cx="34" cy="50" rx="26" ry="22" fill="url(#mj)" stroke="#8a5a08" stroke-width="2"/><ellipse cx="34" cy="50" rx="9" ry="8" fill="#c7901e" stroke="#8a5a08"/><ellipse cx="86" cy="50" rx="26" ry="22" fill="url(#mj)" stroke="#8a5a08" stroke-width="2"/><ellipse cx="86" cy="50" rx="9" ry="8" fill="#c7901e" stroke="#8a5a08"/>
<path d="M22 22 v12 M34 18 v14" stroke="#c2410c" stroke-width="2.5"/></svg>`,
dholak:`<svg viewBox="0 0 140 80"><defs><linearGradient id="dk" y1="0" y2="1" x1="0" x2="0"><stop offset="0" stop-color="#d1782d"/><stop offset=".5" stop-color="#a9521a"/><stop offset="1" stop-color="#6b2f0a"/></linearGradient></defs>
<path d="M18 14 Q70 2 122 14 L122 66 Q70 78 18 66Z" fill="url(#dk)" stroke="#4a1f05" stroke-width="2"/><ellipse cx="18" cy="40" rx="10" ry="26" fill="#f3e3c6" stroke="#4a1f05" stroke-width="2"/><ellipse cx="122" cy="40" rx="10" ry="26" fill="#efdcbc" stroke="#4a1f05" stroke-width="2"/>
<g stroke="#f6d9a8" stroke-width="1.5" fill="none">${[0,1,2,3,4,5].map(i=>`<path d="M${22+i*17} ${12+Math.abs(2.5-i)*0} L${39+i*17} 68"/><path d="M${39+i*17} 12 L${22+i*17} 68"/>`).join('')}</g><g fill="#f6b93b">${[0,1,2,3,4,5,6].map(i=>`<circle cx="${22+i*16.5}" cy="40" r="2.3"/>`).join('')}</g></svg>`,
bell:`<svg viewBox="0 0 80 110"><defs><linearGradient id="bl" x1="0" x2="1"><stop offset="0" stop-color="#a8740f"/><stop offset=".45" stop-color="#ffe08a"/><stop offset="1" stop-color="#9a6508"/></linearGradient></defs>
<path d="M40 4 l6 10 h-12z" fill="#c99a2c"/><rect x="35" y="12" width="10" height="20" rx="3" fill="url(#bl)"/><circle cx="40" cy="14" r="5" fill="#e2b13c" stroke="#7a5206"/>
<path d="M40 32 Q16 34 14 72 Q12 86 6 92 H74 Q68 86 66 72 Q64 34 40 32Z" fill="url(#bl)" stroke="#7a5206" stroke-width="2"/><rect x="4" y="90" width="72" height="7" rx="3.5" fill="#d9a72c" stroke="#7a5206"/><circle cx="40" cy="102" r="6" fill="#b8860b" stroke="#7a5206"/><path d="M20 70 h40" stroke="#fff3c0" stroke-width="2" opacity=".7"/></svg>`,
shankh:`<svg viewBox="0 0 120 80"><defs><radialGradient id="sk" cx=".35" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fbeee0"/><stop offset="1" stop-color="#e0bfa0"/></radialGradient></defs>
<path d="M10 42 Q20 8 62 10 Q100 12 112 36 Q100 40 92 52 Q74 76 40 70 Q16 66 10 42Z" fill="url(#sk)" stroke="#b58660" stroke-width="2"/><path d="M28 40 Q40 22 62 24 Q84 26 92 44" stroke="#d9a983" stroke-width="2.5" fill="none"/><path d="M38 52 Q54 40 76 46" stroke="#d9a983" stroke-width="2" fill="none"/>
<path d="M112 36 l6 -4 l-2 10z" fill="#f2d2b0" stroke="#b58660"/><path d="M10 42 l-6 -3 l2 8z" fill="#f2d2b0" stroke="#b58660"/><path d="M50 12 q4 -6 10 -2" stroke="#c2410c" stroke-width="2" fill="none"/><circle cx="46" cy="58" r="3" fill="#c2410c"/></svg>`,
damru:`<svg viewBox="0 0 80 100"><defs><linearGradient id="dm" x1="0" x2="1"><stop offset="0" stop-color="#7a3810"/><stop offset=".5" stop-color="#c47a35"/><stop offset="1" stop-color="#6b300c"/></linearGradient></defs>
<path d="M10 10 H70 L44 50 L70 90 H10 L36 50Z" fill="url(#dm)" stroke="#3e1804" stroke-width="2"/><ellipse cx="40" cy="10" rx="30" ry="6" fill="#f3e3c6" stroke="#3e1804" stroke-width="2"/><ellipse cx="40" cy="90" rx="30" ry="6" fill="#efdcbc" stroke="#3e1804" stroke-width="2"/>
<rect x="32" y="45" width="16" height="10" rx="2" fill="#c2410c"/><path d="M48 50 q16 4 22 -6" stroke="#c2410c" stroke-width="2" fill="none"/><circle cx="71" cy="43" r="4" fill="#f6b93b"/><path d="M32 50 q-16 -4 -22 6" stroke="#c2410c" stroke-width="2" fill="none"/><circle cx="9" cy="57" r="4" fill="#f6b93b"/></svg>`};
// Opening intro: logo + instruments slowly flying in. Shown once each time the app is opened; tap to skip.
(function(){try{if(sessionStorage.getItem("ehmccIntro"))return;sessionStorage.setItem("ehmccIntro","1")}catch(e){}
 const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const css=`#intro{position:fixed;inset:0;z-index:100;overflow:hidden;background:radial-gradient(circle at 50% 42%,#ffb45a 0,#e0661a 18%,#9c2a14 45%,#4a0d17 80%);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .8s ease}
#intro.out{opacity:0;pointer-events:none}
#intro .rays{position:absolute;left:50%;top:42%;width:170vmax;height:170vmax;margin:-85vmax 0 0 -85vmax;background:repeating-conic-gradient(#fff2 0 4deg,#fff0 4deg 15deg);animation:irot 40s linear infinite;mask:radial-gradient(circle,#000 10%,#0000 55%);-webkit-mask:radial-gradient(circle,#000 10%,#0000 55%)}
#intro .ctr{position:relative;z-index:2;text-align:center;color:#fff;transform:translateY(-4vh)}
#intro .lg{width:min(44vw,210px);height:min(44vw,210px);border-radius:50%;background:#fff;box-shadow:0 0 0 6px #f6b93b,0 0 50px 14px #ffd27a;animation:ilogo 1.6s cubic-bezier(.2,.8,.2,1) both}
#intro h1{margin:18px 0 2px;font:700 clamp(28px,8vw,44px)/1.15 Hind,"Noto Sans Devanagari",sans-serif;text-shadow:0 2px 10px #0006;animation:ifade 1.2s .9s both}
#intro p{margin:0;font:500 clamp(14px,3.8vw,18px)/1.35 Hind,sans-serif;color:#ffe9c7;animation:ifade 1.2s 1.3s both}
#intro .i{position:absolute;z-index:1;filter:drop-shadow(0 6px 10px #0006);animation:ifly 2.8s cubic-bezier(.22,.8,.3,1) both,ibob 3.2s ease-in-out infinite alternate;animation-delay:var(--d),calc(var(--d) + 2.8s)}
#intro .i svg{width:100%;height:auto;display:block}
#intro .n{position:absolute;z-index:1;color:#ffe3a6;font-size:26px;opacity:0;animation:inote 4s linear infinite;animation-delay:var(--d)}
#intro .skip{position:absolute;z-index:3;bottom:calc(18px + env(safe-area-inset-bottom));left:0;right:0;text-align:center;font:500 14px Hind,sans-serif;color:#ffe9c7cc;animation:ifade 1s 2s both}
@keyframes ilogo{from{transform:scale(.3) rotate(-90deg);opacity:0}to{transform:none;opacity:1}}
@keyframes ifade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes ifly{from{transform:translate(var(--fx),var(--fy)) rotate(var(--fr)) scale(.5);opacity:0}to{transform:rotate(var(--r));opacity:1}}
@keyframes ibob{from{translate:0 0}to{translate:0 -10px}}
@keyframes inote{0%{opacity:0;transform:translateY(0)}15%{opacity:.9}100%{opacity:0;transform:translateY(-38vh) translateX(20px) rotate(20deg)}}
@keyframes irot{to{transform:rotate(360deg)}}`;
 const P=[["tabla",3,9,"30vw",-10,"-60vw","-40vh",-80,.2],["harmonium",64,8,"33vw",8,"60vw","-40vh",70,.45],["bansuri",27,73,"44vw",-14,"-70vw","10vh",-40,.7],["manjira",2,59,"25vw",-8,"-60vw","0vh",-120,.95],["dholak",70,60,"28vw",10,"60vw","0vh",120,1.15],["bell",8,80,"17vw",-6,"-50vw","40vh",-60,1.35],["shankh",72,80,"24vw",12,"60vw","40vh",90,1.55],["damru",44,1,"13vw",0,"0vw","-50vh",180,1.75]];
 const st=document.createElement("style");st.textContent=css;document.head.append(st);
 const ov=document.createElement("div");ov.id="intro";ov.setAttribute("role","presentation");
 ov.innerHTML='<div class="rays"></div>'+P.map(([k,x,y,w,r,fx,fy,fr,d])=>`<div class="i" style="left:${x}%;top:${y}%;width:min(${w},${parseFloat(w)*5.2}px);--r:${r}deg;--fx:${fx};--fy:${fy};--fr:${fr}deg;--d:${rm?0:d}s">${INST[k]}</div>`).join("")+
  ["♪","♫","♩","♬","♪","♫"].map((n,i)=>`<span class="n" style="left:${12+i*15}%;top:${62+(i%2)*10}%;--d:${1+i*.6}s">${n}</span>`).join("")+
  '<div class="ctr"><img class="lg" src="img/icon-512.png" alt="EHMCC"><h1>EHMCC भजन टीम</h1><p>Edinburgh Hindu Mandir &amp; Cultural Centre</p><p style="margin-top:6px;color:#fff">🙏 जय श्री राम · जय श्री कृष्ण 🙏</p></div><div class="skip">आगे जाने के लिए कहीं भी छुएँ</div>';
 const go=()=>{if(ov.classList.contains("out"))return;ov.classList.add("out");setTimeout(()=>ov.remove(),900)};
 ov.addEventListener("click",go);setTimeout(go,rm?1500:4800);
 (document.body||document.documentElement).append(ov)})();
