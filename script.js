(()=>{const root=document.documentElement;const page=location.pathname.split("/").pop();const nav=performance.getEntriesByType("navigation")[0];let seen=false,flagged=false;try{seen=!!sessionStorage.getItem("elora-seen");sessionStorage.setItem("elora-seen","1")}catch(_){}if(page!==""&&page!=="index.html")return;try{flagged=!!sessionStorage.getItem("elora-reload");sessionStorage.removeItem("elora-reload")}catch(_){}if(seen&&!(nav&&nav.type==="reload")&&!flagged)return;root.classList.add("pl");const MIN=3400;const stages=[[0,"Building the shelves"],[.35,"Hanging the lamp"],[.65,"Adding a little green"],[.88,"Switching on the lights"]];const el=document.createElement("div");el.id="preloader";el.setAttribute("aria-hidden","true");el.innerHTML=`
        <div class="pl-center">
            <div class="pl-markwrap">
                <span class="pl-glow"></span>
                <svg class="pl-mark" viewBox="0 0 40 40" fill="none" stroke="currentColor"
                     stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path class="dr" pathLength="1" style="--d:0s"    d="M10 5v30"/>
                    <path class="dr" pathLength="1" style="--d:.45s"  d="M10 5h22"/>
                    <path class="dr" pathLength="1" style="--d:.75s"  d="M10 20h13"/>
                    <path class="dr" pathLength="1" style="--d:1.05s" d="M10 35h22"/>

                    <g class="pl-lamp">
                        <path class="dr" pathLength="1" style="--d:1.5s" d="M26 5v5" stroke="var(--gold)"/>
                        <path class="pl-shade" d="M21.5 15.5l1.7-5.5h5.6l1.7 5.5z"/>
                        <circle class="pl-bulb" cx="26" cy="18.2" r="1.8"/>
                    </g>

                    <path class="dr" pathLength="1" style="--d:1.9s"  d="M24 35v-3.5h6V35"/>
                    <path class="dr" pathLength="1" style="--d:2.15s" d="M27 31.5c0-3-2-4.5-3.5-5M27 31.5c0-3 2-4.5 3.5-5" stroke="var(--gold)"/>
                </svg>
            </div>

            <div class="pl-name">Elora Studio</div>
            <div class="pl-bar"><span></span></div>
            <p class="pl-stage">${stages[0][1]}</p>
        </div>
    `;document.body.appendChild(el);root.classList.add("ready");const bar=el.querySelector(".pl-bar span");const stage=el.querySelector(".pl-stage");let loaded=document.readyState==="complete";addEventListener("load",()=>{loaded=true},{once:true});let finished=false;let lastStage=-1;const t0=performance.now();const finish=()=>{if(finished)return;finished=true;try{sessionStorage.setItem("elora-pl","1")}catch(_){}el.classList.add("pl-out");setTimeout(()=>{root.classList.add("done");el.remove()},1500)};const tick=now=>{if(finished)return;const t=Math.min(1,(now-t0)/MIN);const p=Math.min(loaded?1:.92,1-Math.pow(1-t,2));bar.style.width=p*100+"%";let s=0;stages.forEach((x,i)=>{if(p>=x[0])s=i});if(s!==lastStage){lastStage=s;stage.textContent=stages[s][1]}if(p>=1){setTimeout(finish,500);return}requestAnimationFrame(tick)};requestAnimationFrame(tick);setTimeout(finish,7e3)})();const pageReload=performance.getEntriesByType("navigation")[0];if(pageReload&&pageReload.type==="reload"){const currentPage=location.pathname.split("/").pop();if(currentPage!==""&&currentPage!=="index.html"){window.location.replace("./index.html")}else{window.scrollTo(0,0)}}const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];$(".menu").onclick=e=>{const u=$("nav ul");u.classList.toggle("open");e.target.setAttribute("aria-expanded",u.classList.contains("open"))};addEventListener("scroll",()=>{document.body.classList.toggle("sc",scrollY>40)},{passive:true});function count(el){const n=+el.dataset.n;const s=el.dataset.s||"";let c=0;const st=Math.max(1,n/50);const t=setInterval(()=>{c+=st;if(c>=n){c=n;clearInterval(t)}el.textContent=Math.round(c).toLocaleString("en-IN")+s},30)}const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);if(e.target.dataset.n)count(e.target)}})},{threshold:.15});$$(".rv").forEach(x=>x.classList.remove("rv"));$$("[data-n]").forEach(x=>io.observe(x));const sp=document.body.appendChild(Object.assign(document.createElement("div"),{className:"sp"}));addEventListener("scroll",()=>{sp.style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+"%"},{passive:true});const bad=i=>i.classList.add("broken");addEventListener("error",e=>{if(e.target.tagName==="IMG"){bad(e.target)}},true);$$("img").forEach(i=>{if(i.complete&&!i.naturalWidth){bad(i)}});const fb=$$(".filters button");fb.forEach(b=>{b.onclick=()=>{fb.forEach(x=>x.classList.remove("on"));b.classList.add("on");$$(".tile[data-cat]").forEach(t=>{t.style.display=b.dataset.f==="all"||t.dataset.cat===b.dataset.f?"":"none"})}});const lb=$("#lb");if(lb){const open=t=>{lb.querySelector(".lbimg").innerHTML=t.querySelector("img").outerHTML.replace("w=900","w=1400");lb.querySelector("p").textContent=t.dataset.cap;lb.classList.add("open")};$$(".tile[data-cap]").forEach(t=>{t.onclick=()=>open(t);t.onkeydown=e=>{if(e.key==="Enter"){open(t)}}});lb.onclick=()=>lb.classList.remove("open");addEventListener("keydown",e=>{if(e.key==="Escape"){lb.classList.remove("open")}})}const sl=$$(".slide");if(sl.length){let i=0;const go=n=>{sl[i].classList.remove("on");i=(n+sl.length)%sl.length;sl[i].classList.add("on")};$("#nx").onclick=()=>go(i+1);$("#pv").onclick=()=>go(i-1);setInterval(()=>go(i+1),6e3)}const ba=$("#ba");if(ba){$("#bar").oninput=e=>{ba.style.setProperty("--p",e.target.value+"%")}}const inr=n=>"\u20B9"+(Math.round(n/1e3)*1e3).toLocaleString("en-IN");const est=()=>{const o=$("#est");if(!o)return;const a=+$("#area").value;if(!a||a<50){o.textContent="Enter an area";return}let t=+$("#tier").value*+$("#room").selectedOptions[0].dataset.m*a;$$("[data-x]:checked").forEach(c=>{t+=+c.dataset.x});o.textContent=inr(t*.9)+" \u2013 "+inr(t*1.1)};["area","tier","room"].forEach(i=>{$("#"+i)?.addEventListener("input",est)});$$("[data-x]").forEach(c=>{c.onchange=est});est();const WEB3_KEY="47c58953-1230-4995-b337-16fcd0112a31";const fname=i=>{const l=i.closest("label");const n=l&&[...l.childNodes].find(x=>x.nodeType===3&&x.textContent.trim());return n?n.textContent.trim():i.name||"Field"};const collect=f=>{const d={};f.querySelectorAll("input,select,textarea").forEach(i=>{if(i.type!=="checkbox"){d[fname(i)]=i.tagName==="SELECT"?i.selectedOptions[0].textContent.trim():i.value.trim()}});if(f.querySelector("[data-x]")){d["Add-ons"]=[...f.querySelectorAll("[data-x]:checked")].map(c=>c.closest("label").textContent.trim()).join(", ")||"None";d["Estimated range"]=$("#est").textContent}return d};const check=f=>{let ok=true;f.querySelectorAll("[data-r]").forEach(i=>{const m=i.parentElement.querySelector(".err");let msg="";if(!i.value.trim()){msg="This field is required."}else if(i.type==="email"&&!/^\S+@\S+\.\S+$/.test(i.value)){msg="Enter a valid email, like name@mail.com."}else if(i.type==="date"&&i.value<i.min){msg="Choose a date from tomorrow onwards."}else if(i.type==="tel"&&!/^[6-9]\d{9}$/.test(i.value)){msg="Enter a 10-digit Indian mobile number."}m.textContent=msg;if(msg){ok=false}});return ok};$$("form[data-v]").forEach(f=>{const s=f.querySelector(".ok");const b=f.querySelector("button.btn");const okMsg=s.textContent;f.onsubmit=async e=>{e.preventDefault();if(!check(f))return;const d=collect(f);fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:f.dataset.subject||"Enquiry",name:d.Name,email:d.Email,phone:d.Mobile,...d})}).catch(()=>{});const label=b.textContent;const book=f.hasAttribute("data-book");const msg=book?"Booking received for "+d["Preferred date"]+", "+d["Time slot"]+". We will call you to confirm.":okMsg;b.disabled=true;b.textContent="Sending\u2026";s.classList.remove("bad");let sent=false;let why="We could not send this. Please call +91 77084 84377 or try again.";if(WEB3_KEY.startsWith("PASTE")){why="Email is not connected yet. Add your Web3Forms key in script.js."}else{try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:WEB3_KEY,subject:(f.dataset.subject||"Website enquiry")+" from "+(d.Name||"visitor"),from_name:"Elora Studio Website",botcheck:"",name:d.Name,email:d.Email,...d})});sent=(await r.json()).success}catch(_){}}b.disabled=false;b.textContent=label;if(sent){s.textContent=msg;f.reset();est()}else{s.textContent=why;s.classList.add("bad")}s.style.display="block";s.focus()}});const whatsapp=document.querySelector(".wa");if(whatsapp){whatsapp.innerHTML=`
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0
            C5.5 0 .2 5.3.2 11.8c0 2.1.6 4.1 1.6 5.9L0
            24l6.5-1.7a12 12 0 0 0 5.6 1.4h.1
            c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.4z
            M12.1 21.7c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.8 1
            1-3.7-.3-.4a9.8 9.8 0 1 1 8.5 4.7zm5.4-7.3
            c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2
            l-.9 1.1c-.2.2-.4.2-.7.1-1.9-.9-3.1-1.7-4.3-3.8
            -.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5l-.9-2.1
            c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4
            -.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2
            4.9 4.4 1.8.8 2.5.9 3.4.8.5-.1 1.7-.7
            2-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4z"/>
        </svg>
    `;whatsapp.setAttribute("aria-label","Chat with us on WhatsApp")}const topButton=document.createElement("button");topButton.id="backToTop";topButton.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><g class="lamp"><path d="M20 0v10" stroke="currentColor" stroke-width="1.6"/><path d="M12 25l3-14h10l3 14z" fill="currentColor"/><circle class="lb" cx="20" cy="28" r="3.2" fill="var(--gold)"/><g class="chain"><path d="M26 22v9" stroke="var(--gold)" stroke-width="1.4"/><circle cx="26" cy="33" r="1.8" fill="var(--gold)"/></g></g></svg>';topButton.setAttribute("aria-label","Back to top");document.body.appendChild(topButton);window.addEventListener("scroll",()=>{topButton.classList.toggle("show",window.scrollY>300)});topButton.addEventListener("click",()=>{topButton.classList.add("pulled");setTimeout(()=>topButton.classList.remove("pulled"),900);window.scrollTo({top:0,behavior:"smooth"})});const header=document.querySelector("header");let lastScroll=window.scrollY;window.addEventListener("scroll",()=>{const currentScroll=window.scrollY;if(currentScroll<=10){header.classList.remove("nav-hidden")}else if(currentScroll>lastScroll){header.classList.add("nav-hidden")}else if(currentScroll<lastScroll){header.classList.remove("nav-hidden")}lastScroll=currentScroll},{passive:true});(()=>{const themes=[["emerald","#0F3D33","#C8A25E","Emerald"],["plum","#3B1D3A","#D9A66C","Plum"],["teal","#0E3B43","#D4A373","Teal"],["navy","#14284B","#C9A24B","Classic navy"]];const root=document.documentElement;const box=document.createElement("div");box.className="themes";box.setAttribute("role","group");box.setAttribute("aria-label","Colour theme");const apply=name=>{if(name==="emerald")delete root.dataset.theme;else root.dataset.theme=name;try{localStorage.setItem("elora-theme",name)}catch(_){}box.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.t===name)))};themes.forEach(([id,a,b,label])=>{const btn=document.createElement("button");btn.type="button";btn.dataset.t=id;btn.title=label;btn.setAttribute("aria-label",label+" theme");btn.style.setProperty("--a",a);btn.style.setProperty("--b",b);btn.onclick=()=>apply(id);box.appendChild(btn)});const navList=document.querySelector("nav ul");if(navList){const li=document.createElement("li");li.className="theme-item";li.appendChild(box);navList.appendChild(li)}else{document.body.appendChild(box)}apply(root.dataset.theme||"emerald")})();(()=>{const footer=document.querySelector("footer");if(!footer)return;const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;const icons={instagram:svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>'),youtube:svg('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor"/>'),facebook:svg('<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>'),pin:svg('<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'),phone:svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),mail:svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),clock:svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')};footer.innerHTML=`
        <div class="wrap ft">

            <div class="ft-brand">
                <a class="ft-logo" href="index.html">Elora Studio</a>
                <p>Thoughtful homes and workplaces across Chennai since 2015.
                   One team, one price and a 3-year warranty.</p>

                <div class="ft-social">
                    <a href="#" aria-label="Instagram">${icons.instagram}</a>
                    <a href="#" aria-label="YouTube">${icons.youtube}</a>
                    <a href="#" aria-label="Facebook">${icons.facebook}</a>
                </div>
            </div>

            <div>
                <h4>Quick links</h4>
                <ul class="ft-links">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About</a></li>
                    <li><a href="portfolio.html">Portfolio</a></li>
                    <li><a href="services.html">Services</a></li>
                    <li><a href="process.html">Process</a></li>
                </ul>
            </div>

            <div>
                <h4>Explore</h4>
                <ul class="ft-links">
                    <li></li>
                    <li><a href="quote.html">Get a Quote</a></li>
                    <li><a href="booking.html">Book a Visit</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>
            </div>

            <div>
                <h4>Get in touch</h4>
                <ul class="ft-contact">
                    <li>${icons.pin}<a href="https://www.google.com/maps?q=Nungambakkam,Chennai" target="_blank" rel="noopener">27 Cotton Mill Road, Nungambakkam, Chennai 600034</a></li>
                    <li>${icons.phone}<a href="tel:+917708484377">+91 77084 84377</a></li>
                    <li>${icons.mail}<a href="mailto:pavithraaselvam7@gmail.com">pavithraaselvam7@gmail.com</a></li>
                    <li>${icons.clock}<span>Monday to Saturday<br>9:30 am to 6:30 pm</span></li>
                </ul>

                <div class="ft-status" aria-live="polite">
                    <span class="dot"></span><b></b><span class="when"></span>
                </div>
            </div>

        </div>

        <div class="wrap">
            <div class="ft-bottom">
                <p>\xA9 2026 Elora Studio.</p>
                <p>Designed to be lived in.</p>
            </div>
        </div>
    `;const badge=footer.querySelector(".ft-status");const label=badge.querySelector("b");const when=badge.querySelector(".when");const OPEN=9*60+30,CLOSE=18*60+30;const dur=m=>(m>=60?Math.floor(m/60)+"h ":"")+m%60+"m";const update=()=>{const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date);const get=t=>p.find(x=>x.type===t).value;const day=get("weekday");const mins=+get("hour")%24*60+ +get("minute");const isOpen=day!=="Sun"&&mins>=OPEN&&mins<CLOSE;badge.classList.toggle("closed",!isOpen);if(isOpen){label.textContent="OPEN NOW";when.textContent="Closes in "+dur(CLOSE-mins)}else{label.textContent="CLOSED";when.textContent=day==="Sat"||day==="Sun"||day==="Fri"&&mins>=CLOSE?day==="Fri"?"Opens tomorrow 9:30 am":"Opens Monday 9:30 am":mins>=CLOSE?"Opens tomorrow 9:30 am":"Opens at 9:30 am"}};update();setInterval(update,6e4)})();(()=>{const MARK=`
        <svg class="mark" viewBox="0 0 40 40" aria-hidden="true" fill="none"
             stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <!-- the letter E, built as a shelving unit -->
            <path d="M10 5v30"/>
            <path d="M10 5h22"/>
            <path d="M10 20h13"/>
            <path d="M10 35h22"/>

            <!-- pendant lamp hanging from the top shelf -->
            <g class="lg-lamp">
                <path d="M26 5v5" stroke="var(--gold)" stroke-width="1.6"/>
                <path d="M21.5 15.5l1.7-5.5h5.6l1.7 5.5z" fill="var(--gold)" stroke="none"/>
                <circle class="bulb" cx="26" cy="18.2" r="1.8" fill="var(--gold)" stroke="none"/>
            </g>

            <!-- small plant on the bottom shelf -->
            <path d="M24 35v-3.5h6V35" stroke-width="2"/>
            <path d="M27 31.5c0-3-2-4.5-3.5-5M27 31.5c0-3 2-4.5 3.5-5" stroke="var(--gold)" stroke-width="1.6"/>
        </svg>`;document.querySelectorAll(".logo").forEach(a=>{a.querySelector("svg.mark")?.remove();a.insertAdjacentHTML("afterbegin",MARK)});document.querySelectorAll(".ft-logo, .flogo").forEach(a=>{if(!a.querySelector(".mark"))a.insertAdjacentHTML("afterbegin",MARK)})})();(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver"in window))return;const root=document.documentElement;const q=(s,r=document)=>r.querySelector(s);const all=(s,r=document)=>[...r.querySelectorAll(s)];const rnd=(a,b)=>a+Math.random()*(b-a);const secs=all("main > section");const page=(location.pathname.split("/").pop()||"index.html").replace(".html","")||"index";const watch=[];const add=(box,fx,items)=>{if(!box)return[];box.dataset.fx=fx;const list=items==="&"?[box]:all(items,box);list.forEach(el=>{el.classList.add("fxi");watch.push(el)});return list};const splitChars=el=>{const t=el.textContent.trim();el.setAttribute("aria-label",t);el.textContent="";let i=0;t.split(" ").forEach((w,wi,arr)=>{const word=document.createElement("span");word.className="wd";word.setAttribute("aria-hidden","true");[...w].forEach(c=>{const s=document.createElement("span");s.className="ch";s.textContent=c;s.style.setProperty("--i",i++);s.dataset.keep="";word.appendChild(s)});el.appendChild(word);if(wi<arr.length-1)el.appendChild(document.createTextNode(" "))});return el};const splitWords=el=>{const t=el.textContent.trim();el.setAttribute("aria-label",t);el.innerHTML=t.split(" ").map(w=>`<span class="wd" aria-hidden="true" style="--sx:${rnd(-220,220).toFixed(0)}px;--sy:${rnd(-140,140).toFixed(0)}px;--sr:${rnd(-28,28).toFixed(0)}deg">${w}</span>`).join(" ")};const radial=(box,list)=>{const r=box.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;const d=list.map(el=>{const b=el.getBoundingClientRect();return Math.hypot(b.left+b.width/2-cx,b.top+b.height/2-cy)});[...d.keys()].sort((a,b)=>d[a]-d[b]).forEach((idx,rank)=>{list[idx].style.setProperty("--i",rank);list[idx].dataset.keep=""})};const phead=fx=>{const p=q(".phead");if(!p)return;p.dataset.fx=fx;if(fx==="tileFade"){const t=document.createElement("div");t.className="tiles";for(let i=0;i<70;i++){const c=document.createElement("i");c.style.setProperty("--d",(.2+Math.random()*1.2).toFixed(2)+"s");t.appendChild(c)}p.prepend(t);setTimeout(()=>t.remove(),2400)}if(fx==="panels"){const t=document.createElement("div");t.className="panels";for(let i=0;i<7;i++){const c=document.createElement("i");c.style.setProperty("--d",(i*.09).toFixed(2)+"s");t.appendChild(c)}p.prepend(t);setTimeout(()=>t.remove(),2200)}};const canvasFx=(s,mode)=>{if(!s)return;const cv=document.createElement("canvas");cv.className="dots";s.prepend(cv);const g=cv.getContext("2d");let W,H,mx=-999,my=-999,vis=false;const size=()=>{W=cv.width=s.offsetWidth;H=cv.height=s.offsetHeight};size();addEventListener("resize",size);s.addEventListener("pointermove",e=>{const r=s.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});s.addEventListener("pointerleave",()=>{mx=my=-999});const pts=mode==="lines"?Array.from({length:48},()=>({x:Math.random()*1e3,y:Math.random()*400,vx:rnd(-.25,.25),vy:rnd(-.25,.25)})):[];new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)draw()}).observe(s);const draw=t=>{if(!vis)return;g.clearRect(0,0,W,H);if(mode==="dots"){for(let x=14;x<W;x+=28)for(let y=14;y<H;y+=28){const d=Math.hypot(x-mx,y-my),f=Math.max(0,1-d/170);const r=1.2+Math.sin((t||0)/700+x*.015+y*.015)*.7+f*6;g.fillStyle=`rgba(255,255,255,${.12+f*.7})`;g.beginPath();g.arc(x,y,Math.max(.3,r),0,6.283);g.fill()}}else{pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1});const nodes=mx>-900?pts.concat([{x:mx,y:my,c:1}]):pts;for(let i=0;i<nodes.length;i++){const a=nodes[i];g.fillStyle="rgba(255,255,255,.55)";g.beginPath();g.arc(a.x,a.y,a.c?3:1.6,0,6.283);g.fill();for(let j=i+1;j<nodes.length;j++){const b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y),lim=a.c||b.c?190:110;if(d<lim){g.strokeStyle=`rgba(255,255,255,${(1-d/lim)*(a.c||b.c?.7:.3)})`;g.lineWidth=1;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}}}requestAnimationFrame(draw)}};const baDemo=()=>{const ba2=q("#ba"),bar=q("#bar");if(!ba2||!bar)return;let stop=false;["pointerdown","input","keydown"].forEach(ev=>bar.addEventListener(ev,()=>{stop=true},{once:true}));const o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();setTimeout(()=>{const t0=performance.now();const step=t=>{if(stop)return;const k=Math.min(1,(t-t0)/2800);const v=50+Math.sin(k*Math.PI*2)*-38*(1-k*.25);ba2.style.setProperty("--p",v+"%");bar.value=v;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)},900)},{threshold:.5});o.observe(ba2)};const plans={index(){const hero=q(".hero"),h1=q(".hero h1");if(hero&&h1){h1.innerHTML=h1.textContent.trim().split(/\s+/).map(w=>`<span class="w"><span style="--d:${(.5+Math.random()*1.2).toFixed(2)}s">${w}</span></span>`).join(" ");hero.insertAdjacentHTML("beforeend",'<i class="veil"></i>');const veil=hero.querySelector(".veil");let tx=.72,ty=.42,cx=tx,cy=ty,run=false;const loop=()=>{cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;veil.style.setProperty("--hx",cx*100+"%");veil.style.setProperty("--hy",cy*100+"%");hero.style.setProperty("--px",(cx-.5).toFixed(3));hero.style.setProperty("--py",(cy-.5).toFixed(3));run=Math.abs(tx-cx)+Math.abs(ty-cy)>.001;if(run)requestAnimationFrame(loop)};hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;if(!run){run=true;requestAnimationFrame(loop)}})}add(q(".mq"),"unrollX","&");add(q(".stats"),"rollup",".grid > div");add(secs[1],"hung",".card");add(secs[2],"fan",".tile");add(secs[3],"exposure",".ba");baDemo();add(secs[4],"focusPull",".how-track li");add(secs[5],"flipHinge",".card");add(q(".car"),"tighten","&");const rg=q(".reviews-grid");if(rg){all(".stars",rg).forEach(s=>{s.innerHTML=[...s.textContent.trim()].map((c,k)=>`<span class="st" style="--k:${k}">${c}</span>`).join("")});radial(rg,add(rg,"zigzag",".card"))}const cta=secs[7];if(cta){const h=q("h2",cta);if(h)splitChars(h);add(cta,"lettersRise",".ch, .lead, .btn");canvasFx(cta,"dots")}},about(){phead("tileFade");add(secs[1],"door",":scope .wrap > div");add(q(".stats"),"slot",".grid > div");add(secs[2],"skew",".note > *");add(secs[3],"openV",".card");add(secs[4],"deal",".card").forEach((c,i)=>{const s=i%2?1:-1;c.style.setProperty("--dx",s*rnd(140,220)+"px");c.style.setProperty("--dr",s*rnd(6,12)+"deg")});add(secs[5],"halftone",":scope .wrap > div:first-child, .checks li");const cta=secs[6];if(cta){const h=q("h2",cta);if(h)splitWords(h);add(cta,"scatter",".wd, .lead, .btn");canvasFx(cta,"lines")}},services(){phead("blinds");add(secs[1],"showroom",".sv > .im, .sv h2, .sv p, .sv li, .sv .price")},portfolio(){phead("panels");add(secs[1],"revolve",".filters button, .tile")},process(){phead("typeWipe");add(q(".process-heading"),"riseClip","&");add(q(".process-flow"),"chain",".process-card, .process-arrow");add(q(".payment-section"),"rows","h2, tr")},quote(){phead("develop");add(q("main form"),"unfold",":scope > h2, :scope > .row, :scope > label, :scope > .fs, :scope > .btn");add(q("main aside"),"edge",".land-tag, .land-body > *");const est2=q("#est");if(est2)new MutationObserver(()=>{est2.classList.remove("tick");void est2.offsetWidth;est2.classList.add("tick")}).observe(est2,{childList:true,characterData:true,subtree:true})},booking(){phead("plates");add(q("main aside"),"stairs","h2, p, .steps li, .perks li");add(q("main form"),"zip",":scope > h2, :scope > .row, :scope > label, :scope > .fs, :scope > .btn")},contact(){phead("flicker");add(q("main form"),"tilt",":scope > h2, :scope > .sub, :scope > .row, :scope > label, :scope > .fs, :scope > .btn");add(q("main aside"),"corner",".land-tag, .land-body > h2, .land-body > p, .cinfo > div, .land-stats > div");add(q(".qc-section"),"spring",".qc");add(q(".path-section"),"march",".path");add(q(".find-section"),"cascade",".find-info > *, .map-wrap")}};(plans[page]||plans.index)();const io2=new IntersectionObserver(es=>{let k=0;es.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left).forEach(e=>{const t=e.target;if(!("keep"in t.dataset))t.style.setProperty("--i",k++);t.classList.add("v");io2.unobserve(t)})},{threshold:0,rootMargin:"0px"});watch.forEach(el=>io2.observe(el));root.classList.add("fx-on")})();(()=>{const root=document.documentElement;if(!document.querySelector(".hero"))return;let started=false;const go=()=>{if(started)return;started=true;root.classList.add("enter")};const pl=document.getElementById("preloader");if(!pl){go()}else{new MutationObserver((_,o)=>{if(pl.classList.contains("pl-out")){o.disconnect();go()}}).observe(pl,{attributes:true,attributeFilter:["class"]})}setTimeout(go,8e3)})();(()=>{const page=location.pathname.split("/").pop().replace(".html","");if(page!=="services")return;const root=document.documentElement;const SHOW_AFTER=1e3;const el=document.createElement("div");el.className="pu";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-labelledby","pu-title");el.innerHTML=`
        <div class="pu-card">
            <button class="pu-x" type="button" aria-label="Close">&times;</button>

            <div class="pu-side" aria-hidden="true">
                <svg class="pu-mark" viewBox="0 0 40 40" fill="none" stroke="currentColor"
                     stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M10 5v30M10 5h22M10 20h13M10 35h22"/>
                    <g class="pu-lamp">
                        <path d="M26 5v5" stroke="var(--gold)"/>
                        <path d="M21.5 15.5l1.7-5.5h5.6l1.7 5.5z" fill="var(--gold)" stroke="none"/>
                        <circle class="pu-bulb" cx="26" cy="18.2" r="1.8" stroke="none"/>
                    </g>
                    <path d="M24 35v-3.5h6V35"/>
                    <path d="M27 31.5c0-3-2-4.5-3.5-5M27 31.5c0-3 2-4.5 3.5-5" stroke="var(--gold)"/>
                </svg>
                <p class="pu-brand">Elora Studio</p>
            </div>

            <div class="pu-body">
                <span class="pu-eyebrow">Free site visit</span>
                <h2 id="pu-title">Let\u2019s design a home you\u2019ll love</h2>
                <p>Book a free site visit and our team will measure your space and talk through your ideas. No cost, no obligation.</p>

                <ul class="pu-points">
                    <li>3-year warranty</li>
                    <li>One team, one price</li>
                    <li>Chennai since 2015</li>
                </ul>

                <div class="pu-actions">
                    <a class="pu-btn" href="booking.html">Book a free visit</a>
                    <a class="pu-btn ghost" href="quote.html">Get a quote</a>
                </div>

                <button class="pu-later" type="button">Maybe later</button>
            </div>
        </div>
    `;document.body.appendChild(el);let opener=null;const open=()=>{opener=document.activeElement;el.classList.add("open");root.classList.add("pu-open");el.querySelector(".pu-x").focus()};const close=()=>{el.classList.remove("open");root.classList.remove("pu-open");if(opener&&opener.focus)opener.focus()};el.querySelector(".pu-x").addEventListener("click",close);el.querySelector(".pu-later").addEventListener("click",close);el.addEventListener("click",e=>{if(e.target===el)close()});addEventListener("keydown",e=>{if(!el.classList.contains("open"))return;if(e.key==="Escape")close();if(e.key==="Tab"){const f=[...el.querySelectorAll("button, a[href]")];const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});setTimeout(open,SHOW_AFTER)})();(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver"in window))return;const bg=document.querySelector(".book-grid");const page=(location.pathname.split("/").pop()||"").replace(".html","");if(!bg||!["booking","quote","contact"].includes(page))return;bg.dataset.pe=page;const a=bg.querySelector(".book-info"),f=bg.querySelector("form");if(a&&f){const ar=a.getBoundingClientRect(),fr=f.getBoundingClientRect();bg.dataset.side=Math.abs(ar.left-fr.left)<8?"stack":ar.left>fr.left?"r":"l"}const odometer=()=>{const el=document.querySelector("#est");if(!el)return;const final=el.textContent;let n=0;const t=setInterval(()=>{const lo=Math.round(Math.random()*90+10)*1e4;el.textContent="\u20B9"+lo.toLocaleString("en-IN")+" \u2013 \u20B9"+(lo+15e4).toLocaleString("en-IN");if(++n>26){clearInterval(t);el.textContent=final}},55)};new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();bg.classList.add("pev");if(page==="quote")setTimeout(odometer,900)},{threshold:0}).observe(bg)})();(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(!/contact/.test(location.pathname))return;const p=document.querySelector(".phead");if(!p)return;p.dataset.fx="envelope";const h=p.querySelector("h1");if(h){const t=h.textContent.trim();h.setAttribute("aria-label",t);h.innerHTML=t.split(/\s+/).map((w,i)=>`<span class="pw" aria-hidden="true" style="--w:${i}">${w}</span>`).join(" ")}p.insertAdjacentHTML("afterbegin",'<div class="env" aria-hidden="true"><i class="back"></i><i class="flap"></i><b class="seal">E</b></div>');setTimeout(()=>p.querySelector(".env")?.remove(),2600)})();(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(!/quote/.test(location.pathname))return;const p=document.querySelector(".phead");if(!p)return;p.dataset.fx="stamp";const h=p.querySelector("h1");if(h){const t=h.textContent.trim();h.innerHTML=t.split(/\s+/).map((w,i)=>`<span class="sw" aria-hidden="true" style="--w:${i}">${w}</span>`+(w.endsWith(",")?"<br>":"")).join(" ")}p.insertAdjacentHTML("afterbegin",'<div class="ptag" aria-hidden="true"><i class="str"></i><div class="tag"><b>FREE</b><span>QUOTE</span></div></div>')})();(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(!/process/.test(location.pathname))return;const p=document.querySelector(".phead");if(!p)return;p.dataset.fx="blind";const h=p.querySelector("h1");if(h){const t=h.textContent.trim();h.setAttribute("aria-label",t);h.innerHTML=t.split(/\s+/).map((w,i)=>`<span class="bw" aria-hidden="true" style="--w:${i}">${w}</span>`+(w.endsWith(",")?"<br>":"")).join(" ")}p.insertAdjacentHTML("afterbegin",`
        <div class="blind" aria-hidden="true">
            <div class="fab"></div>
            <div class="rail"></div>
            <div class="cord"><i></i></div>
        </div>
        <div class="chips" aria-hidden="true">
            ${[1,2,3,4,5].map(k=>`<i style="--k:${k}"><b>0${k}</b></i>`).join("")}
        </div>`);setTimeout(()=>p.querySelector(".blind")?.remove(),3800)})();(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(!/services/.test(location.pathname))return;document.querySelectorAll(".sv").forEach((sv,n)=>{const im=sv.querySelector(".im");if(im){const t=n%2?"cur":"dr";im.insertAdjacentHTML("beforeend",`<i class="${t} L" aria-hidden="true"></i><i class="${t} R" aria-hidden="true"></i>`)}const p=sv.querySelector(".price");const m=p&&p.textContent.match(/\d[\d,]*/);if(!m)return;const full=p.textContent,target=+m[0].replace(/,/g,"");p.textContent=full.replace(m[0],"0");new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();setTimeout(()=>{const t0=performance.now();const step=now=>{const k=Math.min(1,(now-t0)/1200),e=1-Math.pow(1-k,3);p.textContent=full.replace(m[0],Math.round(target*e).toLocaleString("en-IN"));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)},900)},{threshold:.6}).observe(p)})})();(()=>{const form=document.querySelector("form[data-book]");const grid=form&&form.closest(".book-grid");if(!form||!grid)return;const PAY={fee:500,payee:"Elora Studio",upiId:"yourname@upi",qrImage:"",note:"It is adjusted in your final project fee."};const rupee=n=>"\u20B9"+Number(n).toLocaleString("en-IN");const fmtDate=s=>{const d=new Date(s+"T00:00:00");return isNaN(d)?s:d.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"})};const upiLink=`upi://pay?pa=${PAY.upiId}&pn=${encodeURIComponent(PAY.payee)}&am=${PAY.fee}&cu=INR&tn=${encodeURIComponent("Site visit booking")}`;const qrSrc=PAY.qrImage||`https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=0&data=${encodeURIComponent(upiLink)}`;const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;const cashIcon=ic('<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v.01M18 14.5v.01"/>');const qrIcon=ic('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 17v4"/>');const formBtn=form.querySelector("button.btn");if(formBtn)formBtn.textContent="Continue to payment";const pay=document.createElement("div");pay.className="pay";pay.inert=true;pay.innerHTML=`
        <div class="pay-step" data-step="choose">
            <button type="button" class="pay-back">&larr; Edit my details</button>
            <h2 tabindex="-1">Reserve your slot</h2>
            <p class="pay-sum"></p>

            <div class="pay-opts" role="radiogroup" aria-label="Payment method">
                <label class="pay-opt">
                    <input type="radio" name="paymethod" value="cash">
                    <span class="po-ic">${cashIcon}</span>
                    <span class="po-tx"><b>Pay by cash</b><small>Pay when we visit</small></span>
                </label>
                <label class="pay-opt">
                    <input type="radio" name="paymethod" value="online">
                    <span class="po-ic">${qrIcon}</span>
                    <span class="po-tx"><b>Pay online</b><small>Scan the QR with any UPI app</small></span>
                </label>
            </div>

            <div class="pay-detail" data-for="cash" hidden>
                <h3>Pay in cash at the visit</h3>
                <p>No advance payment is needed today. Please keep <b>${rupee(PAY.fee)}</b> ready in cash for our designer when they arrive. You will get a receipt on the spot, and your slot stays reserved for you.</p>
            </div>

            <div class="pay-detail" data-for="online" hidden>
                <div class="pay-qr">
                    <div class="qr"><img src="${qrSrc}" alt="UPI QR code to pay ${PAY.payee}"></div>
                    <p class="qr-fail" hidden>The QR code could not load. Please pay to the UPI ID below.</p>
                    <p class="pay-amt">Pay <b>${rupee(PAY.fee)}</b> to <b>${PAY.payee}</b></p>
                    <p class="pay-upi">UPI ID: <b>${PAY.upiId}</b></p>
                    <a class="pay-app" href="${upiLink}">On a phone? Open your UPI app</a>
                </div>
                                <div class="pay-field">
                    <span class="pf-label">Payment screenshot</span>
                    <label class="pay-drop" for="pay-shot">
                        <input id="pay-shot" type="file" accept="image/png,image/jpeg,image/webp">
                        <span class="pz-hint">
                            <span class="pz-ic">${ic('<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>')}</span>
                            <b>Choose your payment screenshot</b>
                            <small>or drop it here. PNG, JPG or WEBP, up to 5 MB</small>
                        </span>
                        <span class="pz-chosen" hidden>
                            <img class="pz-preview" alt="Preview of your payment screenshot">
                            <small>Click to choose a different screenshot</small>
                        </span>
                    </label>
                    <p class="pay-file-err" role="alert"></p>
                </div>
            </div>

            <p class="pay-note"></p>
            <p class="pay-err" role="alert"></p>
            <button type="button" class="btn pay-confirm" disabled>Complete my booking</button>
        </div>

        <div class="pay-step pay-done" data-step="done" hidden>
            <svg class="pd-tick" viewBox="0 0 52 52" aria-hidden="true">
                <circle cx="26" cy="26" r="24" pathLength="1"/>
                <path d="M15 27l8 8 15-17" pathLength="1"/>
            </svg>
            <h2 tabindex="-1">Your visit is booked</h2>
            <p class="pd-sub">Thank you, <b class="pd-name"></b>. Our team has received your booking.</p>
            <dl class="pd-list">
                <div><dt>Booking ID</dt><dd class="pd-id"></dd></div>
                <div><dt>Visit</dt><dd class="pd-visit"></dd></div>
                <div><dt>Payment</dt><dd class="pd-pay"></dd></div>
                <div><dt>Amount</dt><dd class="pd-amt"></dd></div>
            </dl>
            <p class="pd-note">We will call you within 2 hours, Monday to Saturday, to confirm your slot.</p>
            <a class="btn" href="index.html">Back to home</a>
            <button type="button" class="pay-back pd-again">Book another visit</button>
        </div>`;grid.appendChild(pay);grid.classList.add("flippable");const $p=s=>pay.querySelector(s);const stepChoose=$p('[data-step="choose"]');const stepDone=$p('[data-step="done"]');const confirmBtn=$p(".pay-confirm");const errBox=$p(".pay-err");const shot=$p("#pay-shot");const shotErr=$p(".pay-file-err");const drop=$p(".pay-drop");const hint=$p(".pz-hint");const chosen=$p(".pz-chosen");const preview=$p(".pz-preview");const radios=[...pay.querySelectorAll('input[name="paymethod"]')];$p(".pay-note").textContent=PAY.note?`Booking token: ${rupee(PAY.fee)}. ${PAY.note}`:"";pay.querySelector(".qr img").addEventListener("error",e=>{e.target.closest(".qr").hidden=true;$p(".qr-fail").hidden=false});let data=null;let method="";const flip=on=>{grid.classList.toggle("flipped",on);form.inert=on;pay.inert=!on;if(on){grid.scrollIntoView({behavior:"smooth",block:"center"});setTimeout(()=>(stepDone.hidden?$p('[data-step="choose"] h2'):$p('[data-step="done"] h2')).focus({preventScroll:true}),750)}};const MAX=5*1024*1024;const okTypes=["image/png","image/jpeg","image/webp"];const fileOK=()=>{const f=shot.files&&shot.files[0];return!!f&&okTypes.includes(f.type)&&f.size<=MAX};const ready=()=>method==="cash"||method==="online"&&fileOK();const refresh=()=>{confirmBtn.disabled=!ready();errBox.textContent=""};const clearShot=()=>{shot.value="";if(preview.src.startsWith("blob:"))URL.revokeObjectURL(preview.src);preview.removeAttribute("src");chosen.hidden=true;hint.hidden=false};const onShot=()=>{const f=shot.files&&shot.files[0];shotErr.textContent="";if(!f){refresh();return}if(!okTypes.includes(f.type)){clearShot();shotErr.textContent="Please choose a PNG, JPG or WEBP image.";refresh();return}if(f.size>MAX){clearShot();shotErr.textContent="That image is over 5 MB. Please choose a smaller one.";refresh();return}preview.src=URL.createObjectURL(f);chosen.hidden=false;hint.hidden=true;refresh()};radios.forEach(r=>r.addEventListener("change",()=>{method=r.value;pay.querySelectorAll(".pay-detail").forEach(d=>{d.hidden=d.dataset.for!==method});refresh()}));shot.addEventListener("change",onShot);["dragenter","dragover"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add("drag")}));["dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove("drag")}));drop.addEventListener("drop",e=>{if(e.dataTransfer.files.length){shot.files=e.dataTransfer.files;onShot()}});form.onsubmit=e=>{e.preventDefault();if(!check(form))return;data=collect(form);$p(".pay-sum").textContent=`Site visit on ${fmtDate(data["Preferred date"])}, ${data["Time slot"]}. Choose how you would like to pay.`;flip(true)};$p(".pay-back").addEventListener("click",()=>flip(false));confirmBtn.addEventListener("click",async()=>{if(!ready()||!data)return;const label=confirmBtn.textContent;confirmBtn.disabled=true;confirmBtn.textContent="Booking your visit\u2026";errBox.textContent="";const orderId="ELR-"+Date.now().toString(36).slice(-5).toUpperCase()+Math.random().toString(36).slice(2,4).toUpperCase();const payment=method==="cash"?"Cash at the visit":"Online (UPI)";let sent=false;try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:WEB3_KEY,subject:"New site visit booking from "+(data.Name||"visitor")+" ("+orderId+")",from_name:"Elora Studio Website",botcheck:"",name:data.Name,email:data.Email,...data,"Booking ID":orderId,"Payment method":payment,"Booking token":rupee(PAY.fee),...method==="online"?{"Payment screenshot":"Selected on the website but not attached. Ask the customer to send it."}:{}})});sent=(await r.json()).success}catch(_){}if(!sent){errBox.textContent="We could not complete your booking. Please check your connection and try again, or call +91 77084 84377.";confirmBtn.textContent=label;confirmBtn.disabled=false;return}const fd=new FormData;fd.append("type","Site visit booking");fd.append("name",data.Name||"");fd.append("email",data.Email||"");fd.append("phone",data.Mobile||"");Object.entries(data).forEach(([k,v])=>fd.append(k,v));fd.append("Booking ID",orderId);fd.append("Payment method",payment);if(method==="online"&&shot.files[0])fd.append("screenshot",shot.files[0]);fetch("/api/enquiry",{method:"POST",body:fd}).catch(()=>{});$p(".pd-name").textContent=data.Name||"there";$p(".pd-id").textContent=orderId;$p(".pd-visit").textContent=fmtDate(data["Preferred date"])+", "+data["Time slot"];$p(".pd-pay").textContent=payment;$p(".pd-amt").textContent=rupee(PAY.fee);stepChoose.hidden=true;stepDone.hidden=false;confirmBtn.textContent=label;form.reset();$p('[data-step="done"] h2').focus({preventScroll:true})});$p(".pd-again").addEventListener("click",()=>{radios.forEach(r=>{r.checked=false});method="";clearShot();shotErr.textContent="";pay.querySelectorAll(".pay-detail").forEach(d=>{d.hidden=true});refresh();stepDone.hidden=true;stepChoose.hidden=false;data=null;flip(false)})})();
