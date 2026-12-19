import emailjs from '@emailjs/browser';
export function initInteractions(){
  const root=document.documentElement, theme=document.getElementById('theme-toggle'), menu=document.getElementById('menu-toggle'), nav=document.getElementById('navigation');
  const read=()=>{try{return localStorage.getItem('kp-theme')}catch{return null}};
  const setTheme=(value)=>{root.dataset.theme=value;theme?.setAttribute('aria-label',value==='light'?'Switch to dark theme':'Switch to light theme');};
  setTheme(read()==='light'?'light':'dark');
  const toggleTheme=()=>{const next=root.dataset.theme==='light'?'dark':'light';setTheme(next);try{localStorage.setItem('kp-theme',next)}catch{}};
  const setMenu=(open)=>{nav?.classList.toggle('open',open);menu?.setAttribute('aria-expanded',String(open));menu?.setAttribute('aria-label',open?'Close navigation':'Open navigation');};
  const toggleMenu=()=>setMenu(menu?.getAttribute('aria-expanded')!=='true');
  const closeMenu=()=>setMenu(false);
  const escape=(e)=>{if(e.key==='Escape')closeMenu();};
  theme?.addEventListener('click',toggleTheme);menu?.addEventListener('click',toggleMenu);nav?.addEventListener('click',closeMenu);document.addEventListener('keydown',escape);
  const motion=document.getElementById('motion-toggle'),track=document.getElementById('tech-track'),form=document.getElementById('contact-form');
  const toggleMotion=()=>{const paused=motion.getAttribute('aria-pressed')!=='true';motion.setAttribute('aria-pressed',String(paused));motion.setAttribute('aria-label',paused?'Resume technology animation':'Pause technology animation');motion.textContent=paused?'▶':'Ⅱ';track?.classList.toggle('paused',paused);};
const sendDraft = async (e) => {
    e.preventDefault();

    const d = new FormData(form);
    const button = form.querySelector('[type="submit"]');

    const templateParams = {
        name: d.get('name'),
        email: d.get('email'),
        title: d.get('subject'),
        message: d.get('message')
    };

    button.disabled = true;

    try {
        await emailjs.send(
            'service_8dyrypr',
            'template_bmwokwa',
            templateParams,
            {
                publicKey: 'BCTfMIRzCGPTc2dkC'
            }
        );

        alert('Message sent successfully!');
        form.reset();

    } catch (error) {
        console.error('EmailJS Error:', error);
        alert('Failed to send message.');
    } finally {
        button.disabled = false;
    }
}; motion?.addEventListener('click',toggleMotion);form?.addEventListener('submit',sendDraft);
  const filters=[...document.querySelectorAll('.skill-filter')], cards=[...document.querySelectorAll('.technology-card')], count=document.getElementById('skill-count'), logos=[...document.querySelectorAll('.brand-logo')];
  const filterSkills=(e)=>{const value=e.currentTarget.dataset.filter;filters.forEach(b=>{const selected=b.dataset.filter===value;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));});let visible=0;cards.forEach(c=>{const show=value==='All'||c.dataset.category===value;c.hidden=!show;if(show){visible++;c.classList.remove('filter-enter');void c.offsetWidth;c.classList.add('filter-enter');}});if(count)count.textContent=visible+' '+(visible===1?'technology':'technologies');};
  const updateLogo=(e)=>{const img=e.currentTarget;img.parentElement.classList.toggle('logo-loaded',img.complete&&img.naturalWidth>0);};
  filters.forEach(b=>b.addEventListener('click',filterSkills));logos.forEach(img=>{img.addEventListener('load',updateLogo);img.addEventListener('error',updateLogo);updateLogo({currentTarget:img});});
  const cleanupNav=initGlideNavigation(nav);
  const cleanupScroll=initPremiumScrolling();
  return ()=>{cleanupNav();cleanupScroll();filters.forEach(b=>b.removeEventListener('click',filterSkills));logos.forEach(img=>{img.removeEventListener('load',updateLogo);img.removeEventListener('error',updateLogo);});theme?.removeEventListener('click',toggleTheme);menu?.removeEventListener('click',toggleMenu);nav?.removeEventListener('click',closeMenu);document.removeEventListener('keydown',escape);motion?.removeEventListener('click',toggleMotion);form?.removeEventListener('submit',sendDraft);};
}

// Replay entrances when elements have moved fully below the viewport on an upward scroll.
function initPremiumScrolling(){
 const bar=document.createElement('div');bar.className='scroll-progress';bar.setAttribute('aria-hidden','true');bar.append(document.createElement('span'));document.body.prepend(bar);
 const progress=()=>{const d=document.documentElement;bar.firstChild.style.transform=`scaleX(${Math.max(0,Math.min(1,window.scrollY/Math.max(1,d.scrollHeight-window.innerHeight)))})`};
 window.addEventListener('scroll',progress,{passive:true});window.addEventListener('resize',progress);progress();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');if(reduced.matches||!('IntersectionObserver' in window)||!Element.prototype.animate)return ()=>{window.removeEventListener('scroll',progress);window.removeEventListener('resize',progress);bar.remove();};
 const motion=new Map();const active=new Map();const pending=new Set();
 function add(selector,type,stagger=0){document.querySelectorAll(selector).forEach((el,i)=>motion.set(el,{type,delay:Math.min(i*stagger,320)}));}
 add('#about .section-head','up');add('#about .about-grid > div:first-child','left');add('#about .experience > .section-label','up');add('#about .timeline-item','right',110);
 add('#skills .section-head, #skills .toolkit-intro, #skills .toolkit-toolbar','up');add('#skills .technology-card','up',55);
 add('#projects .section-head, #projects .more-work','up');add('#projects .project-card','zoom',90);
 add('#education .section-head','up');add('#education .timeline-item','left',110);
 add('#credentials .section-head, #credentials .credential','up',80);
 add('#resume .section-head, #resume .resume-card','up',90);
 add('#contact > .section-label, #contact > h2, #contact > p, #contact > .contact-actions, #contact > .contact-form','blur',65);
 const obs=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)reveal(e.target)},{threshold:.08,rootMargin:'0px 0px -25px 0px'});
 function reveal(el,immediate=false){if(!pending.has(el))return;const {type,delay}=motion.get(el);pending.delete(el);obs.unobserve(el);el.classList.remove('scroll-pending');if(immediate||reduced.matches)return;
 const start={opacity:0,translate:'0 24px',scale:'1',filter:'none'};
 if(type==='left')start.translate='-28px 0';if(type==='right')start.translate='28px 0';if(type==='zoom'){start.translate='0 12px';start.scale='.95'}if(type==='blur')start.filter='blur(5px)';
 const a=el.animate([start,{opacity:1,translate:'0 0',scale:'1',filter:'none'}],{duration:650,delay,easing:'cubic-bezier(.2,.65,.3,1)',fill:'backwards'});active.set(el,a);a.onfinish=()=>{if(active.get(el)===a)active.delete(el)};
 }
 function arm(el){if(pending.has(el))return;const a=active.get(el);if(a){a.cancel();active.delete(el)}pending.add(el);el.classList.add('scroll-pending');obs.observe(el);}
 motion.forEach((_,el)=>arm(el));
 let lastY=window.scrollY;
 const replayOnUp=()=>{const y=window.scrollY;const goingUp=y<lastY;lastY=y;if(!goingUp||reduced.matches)return;
 // Reset only offscreen elements, so nothing disappears while being read.
 for(const el of motion.keys()){if(!pending.has(el)&&el.getClientRects().length&&el.getBoundingClientRect().top>window.innerHeight+40&&!el.contains(document.activeElement))arm(el);}};
 window.addEventListener('scroll',replayOnUp,{passive:true});
 const onFocus=e=>{for(const el of pending)if(el.contains(e.target))reveal(el,true);for(const [el,a] of active)if(el.contains(e.target)){a.cancel();active.delete(el)}};document.addEventListener('focusin',onFocus);
 const showAll=()=>{for(const el of pending)reveal(el,true);for(const a of active.values())a.cancel();active.clear()};
 const onReduced=e=>{if(e.matches)showAll()};reduced.addEventListener('change',onReduced);
 window.addEventListener('beforeprint',showAll);
 return ()=>{showAll();obs.disconnect();document.removeEventListener('focusin',onFocus);reduced.removeEventListener('change',onReduced);window.removeEventListener('beforeprint',showAll);window.removeEventListener('scroll',replayOnUp);window.removeEventListener('scroll',progress);window.removeEventListener('resize',progress);bar.remove();};
}

// V13: approved floating glide + underline, scoped to the menu links.
function initGlideNavigation(nav){
 if(!nav)return ()=>{};
 const links=[...nav.querySelectorAll('a')];
 if(!links.length)return ()=>{};
 const sections=links.map(a=>document.getElementById(a.hash.slice(1)));
 const create=cls=>{const e=document.createElement('div');e.className=cls;e.setAttribute('aria-hidden','true');nav.prepend(e);return e;};
 const pill=create('nav-glide-pill'),underline=create('nav-glide-underline');
 let active=links[0],hovered=null,focused=null,frame=0;
 function move(a){
   if(!a?.offsetWidth||!nav.offsetWidth)return;
   const x=a.offsetLeft,y=a.offsetTop,w=a.offsetWidth,h=a.offsetHeight,inset=Math.min(14,w*.2);
   pill.style.width=w+'px';pill.style.height=h+'px';pill.style.transform=`translate(${x}px,${y}px)`;
   underline.style.width=Math.max(12,w-2*inset)+'px';underline.style.transform=`translate(${x+inset}px,${y+h-3}px)`;
   if(!nav.classList.contains('glide-ready'))nav.classList.add('glide-ready');
 }
 function sync(){move(hovered||focused||active);}
 function select(a){active=a;links.forEach(l=>{l.classList.toggle('active',l===a);if(l===a)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current');});sync();}
 function onScroll(){
   if(frame)return;
   frame=requestAnimationFrame(()=>{frame=0;const line=Math.max(120,window.innerHeight*.27);let i=0;
     sections.forEach((section,index)=>{if(section&&section.getBoundingClientRect().top<=line)i=index;});
     if(window.scrollY>0&&window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3)i=links.length-1;
     if(links[i]!==active)select(links[i]);
   });
 }
 const listeners=[];const listen=(el,event,fn,options)=>{el.addEventListener(event,fn,options);listeners.push(()=>el.removeEventListener(event,fn,options));};
 links.forEach(a=>{
   listen(a,'pointerenter',e=>{if(e.pointerType==='touch')return;hovered=a;sync();});
   listen(a,'pointerleave',()=>{hovered=null;sync();});
   listen(a,'focus',()=>{focused=a;sync();});listen(a,'blur',()=>{focused=null;sync();});
   listen(a,'click',()=>{hovered=null;focused=null;select(a);});
 });
 listen(nav,'pointerleave',()=>{hovered=null;sync();});
 listen(window,'scroll',onScroll,{passive:true});listen(window,'resize',()=>{sync();onScroll();});
 const resize='ResizeObserver'in window?new ResizeObserver(sync):null;resize?.observe(nav);
 const changes=new MutationObserver(()=>{if(nav.classList.contains('open')){requestAnimationFrame(sync);}else{hovered=null;sync();}});
 changes.observe(nav,{attributes:true,attributeFilter:['class']});
 select(links[0]);onScroll();
 return ()=>{listeners.forEach(remove=>remove());resize?.disconnect();changes.disconnect();cancelAnimationFrame(frame);pill.remove();underline.remove();nav.classList.remove('glide-ready');};
}
