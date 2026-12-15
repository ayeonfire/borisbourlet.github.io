/* Anti-clickjacking : si la page est affichée dans le cadre d'un autre site, on la masque et on tente de la sortir du cadre. */
if(window.top!==window.self){document.documentElement.style.display='none';try{window.top.location.replace(window.self.location.href);}catch(e){}}
if(location.protocol==='http:'&&location.hostname==='bourletboris.free.fr'){location.replace('https://bourletboris.pages-perso.free.fr'+location.pathname+location.search+location.hash);}
(function(){var u='Ym91cmxldGJvcmlz',d='ZnJlZS5mcg==';
document.addEventListener('click',function(e){var t=e.target.closest('[data-mail]');if(!t)return;e.preventDefault();window.location.href='mailto:'+atob(u)+'@'+atob(d);});})();

(function(){var g=document.querySelector('.filters');if(!g)return;var cards=document.querySelectorAll('.cards .card[data-cat]');
g.addEventListener('click',function(e){var b=e.target.closest('button[data-f]');if(!b)return;var f=b.getAttribute('data-f');
g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
cards.forEach(function(c){c.hidden=!(f==='all'||c.getAttribute('data-cat')===f);});});})();

(function(){var K='consent-stats-v1',TTL=15552000000,GTM='GTM-T88DM7QF';
function get(){try{var v=JSON.parse(localStorage.getItem(K)||'null');if(v&&Date.now()-v.t<TTL)return v.c;}catch(e){}return null;}
function set(c){try{localStorage.setItem(K,JSON.stringify({c:c,t:Date.now()}));}catch(e){}}
function gtag(){window.dataLayer.push(arguments);}
function load(){if(window.__gtm)return;window.__gtm=1;window.dataLayer=window.dataLayer||[];gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.referrerPolicy='strict-origin-when-cross-origin';s.src='https://www.googletagmanager.com/gtm.js?id='+GTM;document.head.appendChild(s);}
function purge(){document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(n==='_ga'||n.indexOf('_ga_')===0||n==='_gid'||n.indexOf('_gat')===0){['',location.hostname,'.'+location.hostname,'.free.fr'].forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(d?'; domain='+d:'');});}});}
function closeNow(){var b=document.getElementById('cookie');if(b)b.remove();}
function origin(b,t){var r=b.getBoundingClientRect(),q=t.getBoundingClientRect();b.style.setProperty('--ox',(q.left+q.width/2-r.left)+'px');b.style.setProperty('--oy',(q.top+q.height/2-r.top)+'px');}
function close(t){var b=document.getElementById('cookie');if(!b)return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){b.remove();return;}if(t&&t.getBoundingClientRect)origin(b,t);b.removeAttribute('id');b.classList.add('out');window.setTimeout(function(){b.remove();},170);}
function el(t,a,x){var e=document.createElement(t);for(var k in a)e.setAttribute(k,a[k]);if(x)e.textContent=x;return e;}
function show(t){closeNow();var b=el('div',{id:'cookie','class':'cookie',role:'region','aria-label':'Cookies'});
b.appendChild(el('p',{},'Mesure d’audience : j’aimerais compter les visites avec Google Tag Manager et Google Analytics. Rien n’est envoyé à Google sans votre accord.'));
var r=el('div',{'class':'row'});var a=el('button',{type:'button','class':'btn ghost'},'Accepter');var n=el('button',{type:'button','class':'btn ghost'},'Refuser');var l=el('a',{href:'mentions-legales.html'},'Détails');
a.onclick=function(){set('yes');load();close(a);};n.onclick=function(){set('no');purge();if(window.__gtm){gtag('consent','update',{analytics_storage:'denied'});location.reload();return;}close(n);};
r.appendChild(a);r.appendChild(n);r.appendChild(l);b.appendChild(r);document.body.appendChild(b);if(t)origin(b,t);}
var dnt=navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl===true;var c=get();
if(c==='yes'&&!dnt)load();else if(c===null&&!dnt)show();
document.addEventListener('click',function(e){var t=e.target.closest('[data-consent]');if(t){e.preventDefault();show(t);}});})();

/* Menu mobile : fondu à droite et à gauche selon le défilement ; la page courante est ramenée à l’écran ;
   une seule invitation (léger va-et-vient) par session, jamais sous prefers-reduced-motion. */
(function(){var n=document.querySelector('header nav');if(!n)return;
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function m(){var over=n.scrollWidth>n.clientWidth+2;
n.classList.toggle('nav-more',over&&n.scrollLeft+n.clientWidth<n.scrollWidth-2);
n.classList.toggle('nav-less',over&&n.scrollLeft>2);}
n.addEventListener('scroll',m,{passive:true});window.addEventListener('resize',m);
function start(){m();if(n.scrollWidth<=n.clientWidth+2)return;
var c=n.querySelector('a[aria-current]');
if(c&&(c.offsetLeft+c.offsetWidth>n.clientWidth-8)){n.scrollLeft=Math.max(0,c.offsetLeft-(n.clientWidth-c.offsetWidth)/2);m();return;}
var seen=false;try{seen=sessionStorage.getItem('bb-nav-peek')==='1';}catch(e){}
if(seen||reduce||!n.scrollTo)return;
try{sessionStorage.setItem('bb-nav-peek','1');}catch(e){}
window.setTimeout(function(){n.scrollTo({left:40,behavior:'smooth'});window.setTimeout(function(){n.scrollTo({left:0,behavior:'smooth'});},650);},900);}
if(document.readyState==='complete')start();else window.addEventListener('load',start);})();

/* Barre d’accès rapide (mobile) : CV et courriel, visible une fois le haut de page passé. Pas sur la page Contact. */
(function(){if(/contact\.html$/.test(location.pathname))return;
function go(){var nv=document.querySelector('header nav');if(!nv||!document.body||document.querySelector('.mbar'))return;
var b=document.createElement('div');b.className='mbar';b.setAttribute('role','group');b.setAttribute('aria-label','Accès rapide');
var cv=document.createElement('a');cv.className='btn ghost';cv.href='download/CV%20Boris%20BOURLET.pdf';cv.target='_blank';cv.rel='noopener noreferrer';cv.textContent='Télécharger le CV';
var ml=document.createElement('button');ml.type='button';ml.className='btn';ml.setAttribute('data-mail','');ml.textContent='M’écrire';
b.appendChild(cv);b.appendChild(ml);document.body.appendChild(b);document.documentElement.classList.add('has-mbar');
var hero=document.querySelector('.stage,.pagehead');
if(hero&&'IntersectionObserver' in window){new IntersectionObserver(function(es){b.classList.toggle('show',!es[0].isIntersecting);}).observe(hero);}
else{window.addEventListener('scroll',function(){b.classList.toggle('show',window.pageYOffset>500);},{passive:true});}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
