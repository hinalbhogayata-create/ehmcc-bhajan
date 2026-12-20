// Opening intro: the team's own title card picture. Shown once each time the app is opened; tap to skip.
// The temple logo turns in 3D and a ring of light goes round it.
(function(){try{if(sessionStorage.getItem("ehmccIntro"))return;sessionStorage.setItem("ehmccIntro","1")}catch(e){}
 const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
 // logo circle in the 852×1846 picture: centre (424,272), radius ≈172 → in cqw (card width = 100cqw)
 const k=100/852,D=(345*k).toFixed(2),L=((424-172.5)*k).toFixed(2),T=((272-172.5)*k).toFixed(2);
 const css=`#intro{position:fixed;inset:0;z-index:100;overflow:hidden;background:linear-gradient(#fdf8ee,#fbf1e4);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .8s ease}
#intro.out{opacity:0;pointer-events:none}
#intro .icd{position:relative;container-type:inline-size;width:min(100vw,calc(100dvh * 852 / 1846));aspect-ratio:852/1846;animation:icard 1.2s cubic-bezier(.2,.8,.2,1) both}
#intro .icd>img{display:block;width:100%;height:100%}
#intro .lw{position:absolute;left:${L}cqw;top:${T}cqw;width:${D}cqw;height:${D}cqw;perspective:90cqw}
#intro .hole{position:absolute;inset:0;border-radius:50%;background:#fbf4ea}
#intro .coin{position:absolute;inset:0;border-radius:50%;background:url(img/intro.jpg) -${L}cqw -${T}cqw/100cqw auto no-repeat;box-shadow:0 2cqw 4cqw #7a2e0833;animation:iflip 1.8s .2s cubic-bezier(.25,.8,.25,1) both}
#intro .coin:after{content:"";position:absolute;inset:0;border-radius:50%;background:linear-gradient(115deg,#fff0 35%,#fffb 50%,#fff0 65%) -60cqw 0/200% 100% no-repeat;animation:ishine 1.3s 2s ease-out both}
#intro .glow{position:absolute;inset:-9%;border-radius:50%;pointer-events:none;background:radial-gradient(circle,#ffd86b00 58%,#ffd86b88 66%,#ffb34733 72%,#ffd86b00 80%);opacity:0;animation:iglow 2.6s 1.6s ease-in-out infinite}
#intro .ring{position:absolute;inset:-4%;border-radius:50%;pointer-events:none;background:conic-gradient(from 0deg,#fff0 0 62%,#ffe9a000 66%,#fff3c4 86%,#fff 90%,#fff0 94%);-webkit-mask:radial-gradient(circle,#0000 89%,#000 91%,#000 96%,#0000 98%);mask:radial-gradient(circle,#0000 89%,#000 91%,#000 96%,#0000 98%);filter:drop-shadow(0 0 1.4cqw #ffd86b);opacity:0;animation:ispin 2.2s 1.5s linear infinite,ifade .6s 1.5s both}
@keyframes icard{from{opacity:0}to{opacity:1}}
@keyframes ifade{from{opacity:0}to{opacity:1}}
@keyframes iflip{0%{transform:rotateY(-180deg) scale(.7);opacity:0}35%{opacity:1}100%{transform:rotateY(0) scale(1);opacity:1}}
@keyframes ishine{from{background-position:-60cqw 0}to{background-position:60cqw 0}}
@keyframes ispin{to{rotate:360deg}}
@keyframes iglow{0%,100%{opacity:.35;transform:scale(.98)}50%{opacity:1;transform:scale(1.04)}}
${rm?"#intro *{animation:none!important;opacity:1!important}#intro .ring{display:none}":""}
`;
 const st=document.createElement("style");st.textContent=css;document.head.append(st);
 const ov=document.createElement("div");ov.id="intro";ov.setAttribute("role","presentation");
 ov.innerHTML='<div class="icd"><img src="img/intro.jpg" alt="EHMCC भजन Team — ॥ कलौ केशव कीर्तनात् ॥ — Tap to Enter" decoding="async"><div class="lw"><div class="glow"></div><div class="hole"></div><div class="coin"></div><div class="ring"></div></div></div>';
 const go=()=>{if(ov.classList.contains("out"))return;ov.classList.add("out");setTimeout(()=>ov.remove(),900)};
 ov.addEventListener("click",go);setTimeout(go,rm?1500:4500);
 (document.body||document.documentElement).append(ov)})();
