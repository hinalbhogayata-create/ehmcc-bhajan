// Opening intro: the team's own title card picture. Shown once each time the app is opened; tap to skip.
(function(){try{if(sessionStorage.getItem("ehmccIntro"))return;sessionStorage.setItem("ehmccIntro","1")}catch(e){}
 const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const css=`#intro{position:fixed;inset:0;z-index:100;overflow:hidden;background:linear-gradient(#fdf8ee,#fbf1e4);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .8s ease}
#intro.out{opacity:0;pointer-events:none}
#intro .card{position:relative;container-type:inline-size;width:min(100vw,calc(100dvh * 852 / 1846));aspect-ratio:852/1846;animation:icard 1.4s cubic-bezier(.2,.8,.2,1) both}
#intro .card img{display:block;width:100%;height:100%}
#intro .go{position:absolute;left:30%;right:30%;top:86.6%;height:5.2%;display:flex;align-items:center;justify-content:center;gap:2cqw;font:italic 600 4.3cqw/1 Georgia,"Times New Roman",serif;letter-spacing:.06em;color:#fbe7b5;text-shadow:0 .4cqw .8cqw #3a000c99,0 0 2cqw #ffd27a55;animation:ifade 1s 1.2s both}
@keyframes icard{from{opacity:0;transform:scale(1.04)}to{opacity:1;transform:none}}
@keyframes ifade{from{opacity:0}to{opacity:1}}
`;
 const st=document.createElement("style");st.textContent=css;document.head.append(st);
 const ov=document.createElement("div");ov.id="intro";ov.setAttribute("role","presentation");
 ov.innerHTML='<div class="card"><img src="img/intro.jpg" alt="EHMCC भजन Team — ॥ कलौ केशव कीर्तनात् ॥" decoding="async"><div class="go">Tap to Enter ›</div></div>';
 const go=()=>{if(ov.classList.contains("out"))return;ov.classList.add("out");setTimeout(()=>ov.remove(),900)};
 ov.addEventListener("click",go);setTimeout(go,rm?1500:4500);
 (document.body||document.documentElement).append(ov)})();
