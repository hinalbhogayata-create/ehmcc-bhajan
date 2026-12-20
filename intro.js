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
 const css=`@font-face{font-family:IKalam;src:url(fonts/kalam-intro.woff2) format("woff2");font-display:block}@font-face{font-family:IVibes;src:url(fonts/greatvibes-intro.woff2) format("woff2");font-display:block}
#intro{position:fixed;inset:0;z-index:100;overflow:hidden;background:radial-gradient(circle at 50% 42%,#fff6dc 0,#fde7c0 38%,#f7d49c 70%,#efb874 100%);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .8s ease}
#intro.out{opacity:0;pointer-events:none}
#intro .ctr{position:relative;z-index:2;text-align:center;color:#fff;transform:translateY(-3vh)}
#intro .lgw{position:relative;width:min(40vw,190px);height:min(40vw,190px);margin:0 auto;perspective:700px}
#intro .halo{position:absolute;inset:-34%;border-radius:50%;background:repeating-conic-gradient(from 0deg,#ffd86b55 0 6deg,#ffd86b00 6deg 15deg);-webkit-mask:radial-gradient(circle,#000 30%,#0000 70%);mask:radial-gradient(circle,#000 30%,#0000 70%);animation:ifade 1.4s .8s both,ispin 40s linear infinite}
#intro .glow{position:absolute;inset:-10%;border-radius:50%;background:radial-gradient(circle,#ffe9a8 0,#ffd16a88 45%,#ffd16a00 70%);animation:ifade 1.2s .6s both,ipulse 3s 2s ease-in-out infinite alternate}
#intro .coin{position:absolute;inset:0;border-radius:50%;padding:5%;box-sizing:border-box;transform-style:preserve-3d;background:conic-gradient(from 200deg,#fff4c2,#e0a73a,#8c5a10,#f8dc80,#a96f17,#fff4c2);box-shadow:0 14px 24px -10px #6a2a0680,0 4px 8px #6a2a0640,inset 0 2px 3px #fffa,inset 0 -3px 5px #5a330588;animation:ilogo 1.8s cubic-bezier(.2,.8,.2,1) both}
#intro .coin:before{content:"";position:absolute;inset:3.6%;border-radius:50%;background:#7a1020;box-shadow:inset 0 2px 3px #000a,0 1px 0 #fff6}
#intro .lg{position:relative;display:block;width:100%;height:100%;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 2px #c9a24a}
#intro .shine{position:absolute;inset:5%;border-radius:50%;overflow:hidden;pointer-events:none;background:radial-gradient(circle at 50% 130%,#0000 62%,#0002 100%)}
#intro .shine:after{content:"";position:absolute;top:-20%;bottom:-20%;width:38%;left:-60%;background:linear-gradient(100deg,#fff0,#fffc,#fff0);transform:skewX(-18deg);animation:isweep 1.4s 1.9s ease-out both}
#intro .ie{margin:18px 0 0;font:700 12px/1 Hind,sans-serif;letter-spacing:.5em;padding-left:.5em;color:#a0701c;animation:ifade 1s .8s both}
#intro h1{margin:4px 0 0;display:flex;align-items:baseline;justify-content:center;gap:10px;animation:ifade 1.2s .9s both}
#intro h1 .hb{font:700 clamp(46px,13.5vw,62px)/1.2 IKalam,Hind,sans-serif;color:#8e1b2a;text-shadow:0 1px 0 #fff8,0 2px 0 #e0b35a,0 4px 8px #7a2e0833}
#intro h1 .ht{font:400 clamp(46px,13.5vw,62px)/1 IVibes,cursive;padding:0 6px 6px 2px;background:linear-gradient(180deg,#e9b949,#b8860b 60%,#8a5a12);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 2px #7a2e0833)}
#intro .io{color:#c9a24a;margin:4px 0 2px;font-size:13px;letter-spacing:.35em;animation:ifade 1s 1.3s both}
#intro .is{margin:0;font:700 clamp(19px,5.6vw,24px)/1.3 IKalam,Hind,sans-serif;color:#7a1020;animation:ifade 1.2s 1.4s both}
#intro .im{margin:2px 0 10px;font:500 clamp(12px,3.3vw,13.5px)/1.35 Hind,sans-serif;color:#6b4a3e;animation:ifade 1.2s 1.6s both}
#intro p{margin:0;font:500 clamp(14px,3.8vw,18px)/1.35 Hind,sans-serif;color:#7d5c50;animation:ifade 1.2s 1.3s both}
#intro .i{position:absolute;z-index:1;filter:drop-shadow(0 3px 5px #0002);animation:ifly 1.6s cubic-bezier(.22,.8,.3,1) both,ibob 3.2s ease-in-out infinite alternate;animation-delay:var(--d),calc(var(--d) + 1.6s)}
#intro .i svg{width:100%;height:auto;display:block}
#intro .n{position:absolute;z-index:1;color:#e0a04a;font-size:22px;opacity:0;animation:inote 4s linear infinite;animation-delay:var(--d)}
#intro .skip{position:absolute;z-index:3;bottom:calc(18px + env(safe-area-inset-bottom));left:0;right:0;text-align:center;font:500 14px Hind,sans-serif;color:#7d5c50aa;animation:ifade 1s 2s both}
@keyframes ilogo{0%{transform:scale(.35) rotateY(-200deg);opacity:0}60%{opacity:1}100%{transform:rotateY(0) scale(1);opacity:1}}
#intro{background:radial-gradient(circle at 50% 40%,#b8402c 0,#962032 34%,#6a1024 66%,#3e0814 100%)}
#intro:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#0000 55%,#0000 56%),repeating-radial-gradient(circle at 50% 40%,#ffd86b0d 0 2px,#0000 2px 26px);pointer-events:none}
#intro .halo{background:repeating-conic-gradient(from 0deg,#ffd86b66 0 6deg,#ffd86b00 6deg 15deg)}
#intro .glow{background:radial-gradient(circle,#ffe08a 0,#ffc84a88 42%,#ffc84a00 70%)}
#intro .ie,#intro .io{color:#f2c66d}
#intro h1 .hb{color:#fff1d0;text-shadow:0 1px 0 #f2c66d,0 2px 0 #c9902a,0 3px 0 #8a5a12,0 6px 10px #0007}
#intro h1 .ht{background:linear-gradient(180deg,#fff0b8,#f2c66d 45%,#d99a2b);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 2px 3px #0006)}
#intro .is{color:#ffd98a;text-shadow:0 2px 4px #0006}
#intro .im{color:#f6e3cf}
#intro .ctr>p:last-child{color:#f0d2b4}
#intro .skip{color:#fff9}
#intro .n{color:#ffd27a}
#intro .i{filter:drop-shadow(0 0 7px #ffd86b55) drop-shadow(0 10px 8px #0009)}
#intro .i svg{transform:perspective(320px) rotateX(16deg) rotateY(-14deg);animation:itilt 4.5s ease-in-out infinite alternate}
@keyframes itilt{from{transform:perspective(320px) rotateX(16deg) rotateY(-16deg)}to{transform:perspective(320px) rotateX(8deg) rotateY(16deg)}}
#intro{background:radial-gradient(circle at 50% 40%,#ff9a3c 0,#e8483a 22%,#c2185b 46%,#7b1fa2 74%,#3b0a5e 100%)}
#intro:before{background:repeating-radial-gradient(circle at 50% 40%,#fff2 0 1.5px,#0000 1.5px 28px)}
#intro .halo{background:repeating-conic-gradient(from 0deg,#ffe066aa 0 5deg,#ff8a3d00 5deg 10deg,#ff5fa266 10deg 14deg,#ff8a3d00 14deg 20deg)}
#intro .is{background:linear-gradient(90deg,#ffe066,#ffb347,#ffe066);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 2px 3px #0007)}
#intro .io{color:#ffe066}
#intro .pt{position:absolute;z-index:1;top:-6vh;width:12px;height:16px;border-radius:60% 0 60% 0;opacity:.9;animation:ipetal linear infinite;animation-duration:var(--t);animation-delay:var(--d)}
@keyframes ipetal{from{transform:translateY(0) rotate(0)}to{transform:translateY(115vh) translateX(var(--x)) rotate(540deg)}}
#intro{background:radial-gradient(120% 75% at 50% 38%,#f08a2c 0,#d9452f 24%,#a81c45 50%,#5e1260 80%,#2e0a3f 100%)}
#intro:before{background:radial-gradient(circle at 50% 38%,#0000 40%,#0000003a 100%)}
#intro .halo{background:repeating-conic-gradient(from 0deg,#ffe3906e 0 4deg,#ffe39000 4deg 12deg);opacity:.85}
#intro .n{display:none}
#intro .pt{width:9px;height:12px;opacity:.6}
#intro .io{display:flex;align-items:center;justify-content:center;gap:10px;letter-spacing:0;font-size:12px;margin:10px auto 6px}
#intro .io:before,#intro .io:after{content:"";width:56px;height:1px;background:linear-gradient(90deg,#ffe06600,#ffe066)}
#intro .io:after{background:linear-gradient(90deg,#ffe066,#ffe06600)}
#intro .i{opacity:.92}
@media (max-height:720px){#intro .lgw{width:min(26vh,40vw);height:min(26vh,40vw)}#intro .ctr>p:last-child{display:none}#intro .ie{margin-top:12px}#intro h1{font-size:clamp(38px,11vw,50px)}#intro .im{margin-bottom:4px}}
@keyframes ispin{to{rotate:360deg}}
@keyframes ipulse{from{transform:scale(.96);opacity:.75}to{transform:scale(1.06);opacity:1}}
@keyframes isweep{from{left:-60%}to{left:130%}}
@keyframes ifade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes ifly{from{transform:translate(var(--fx),var(--fy)) rotate(var(--fr)) scale(.5);opacity:0}to{transform:rotate(var(--r));opacity:1}}
@keyframes ibob{from{translate:0 0}to{translate:0 -10px}}
@keyframes inote{0%{opacity:0;transform:translateY(0)}15%{opacity:.9}100%{opacity:0;transform:translateY(-38vh) translateX(20px) rotate(20deg)}}
`;
 const P=[["tabla",8,12,"30vw",-10,"-60vw","-40vh",-80,.2],["harmonium",70,12,"33vw",8,"60vw","-40vh",70,.45],["bansuri",34,83,"44vw",-14,"-70vw","10vh",-40,.7],["manjira",6,74,"25vw",-8,"-60vw","0vh",-120,.95],["dholak",74,74,"28vw",10,"60vw","0vh",120,1.15],["bell",12,89,"17vw",-6,"-50vw","40vh",-60,1.35],["shankh",74,89,"24vw",12,"60vw","40vh",90,1.55],["damru",46,6,"13vw",0,"0vw","-50vh",180,1.75]];
 const st=document.createElement("style");st.textContent=css;document.head.append(st);
 const ov=document.createElement("div");ov.id="intro";ov.setAttribute("role","presentation");
 ov.innerHTML=P.map(([k,x,y,w,r,fx,fy,fr,d])=>`<div class="i" style="left:${x}%;top:${y}%;width:min(${parseFloat(w)*.6}vw,${parseFloat(w)*3.2}px);--r:${r}deg;--fx:${fx};--fy:${fy};--fr:${fr}deg;--d:${rm?0:d*.5}s">${INST[k]}</div>`).join("")+
  Array.from({length:rm?0:8},(_,i)=>`<span class="pt" style="left:${(i*37)%100}%;background:${["#ffb300","#ff7043","#ff4f8b","#ffd54f","#f06292","#ff9800"][i%6]};--t:${6+(i%5)*1.3}s;--d:${-(i*.9)}s;--x:${(i%2?1:-1)*(20+i*3)}px"></span>`).join("")+["♪","♫","♩","♬","♪","♫"].map((n,i)=>`<span class="n" style="left:${12+i*15}%;top:${62+(i%2)*10}%;--d:${1+i*.6}s">${n}</span>`).join("")+
  '<div class="ctr"><div class="lgw"><div class="halo"></div><div class="glow"></div><div class="coin"><img class="lg" src="img/logo-256.jpg" alt="EHMCC"><div class="shine"></div></div></div><div class="ie">EHMCC</div><h1><span class="hb">भजन</span><span class="ht">Team</span></h1><div class="io">❁</div><p class="is">॥ कलौ केशव कीर्तनात् ॥</p><p class="im">कलियुग में केशव का कीर्तन ही सबसे उत्तम साधन है</p><p>Edinburgh Hindu Mandir &amp; Cultural Centre</p></div><div class="skip">आगे जाने के लिए कहीं भी छुएँ</div>';
 const go=()=>{if(ov.classList.contains("out"))return;ov.classList.add("out");setTimeout(()=>ov.remove(),900)};
 ov.addEventListener("click",go);setTimeout(go,rm?1500:4000);
 (document.body||document.documentElement).append(ov)})();
