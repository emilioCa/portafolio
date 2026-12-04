import { D, PH } from './i18n.js';

(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* Tema */
  var root=document.documentElement; /* el tema guardado se aplica en el <head> */
  $('#theme').addEventListener('click',function(){
    var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
    root.dataset.theme=dark?'light':'dark';
    try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}
  });

  /* Toast */
  var toast=$('#toast'),tt;
  function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2000)}
  $('#copy').addEventListener('click',function(){
    var v=this.dataset.v;
    (navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(function(){say(T('Correo copiado'))},function(){say(v)});
  });

  /* Habilidades filtrables */
  var data={
    'Backend':['Node.js','Express','Python','Flask','FastAPI','ASP.NET','C#','APIs REST','Microservicios','Swagger'],
    'Frontend':['Angular','TypeScript','JavaScript (ES6+)','HTML5','CSS3','SCSS'],
    'Datos':['PostgreSQL','MySQL','SQL Server','SQL','Modelado de datos'],
    'DevOps y monitoreo':['Docker','Docker Compose','Linux','Bash','Git','GitLab','GitHub','Splunk (SPL)','Nagios'],
    'Prácticas':['Arquitectura de software','Documentación técnica','Jira','RPA (Selenium)']
  };
  var chips=$('.chips'),box=$('#skills'),cur='Todas';
  ['Todas'].concat(Object.keys(data)).forEach(function(k){
    var b=document.createElement('button');b.className='chip';b.textContent=k;b.setAttribute('aria-pressed',k==='Todas');
    b.onclick=function(){cur=k;$$('.chip').forEach(function(c){c.setAttribute('aria-pressed',c===b)});$$('.skill').forEach(function(s){s.classList.toggle('off',k!=='Todas'&&s.dataset.g!==k)})};
    chips.appendChild(b);
  });
  Object.keys(data).forEach(function(g){data[g].forEach(function(n){var s=document.createElement('span');s.className='skill';s.dataset.g=g;s.textContent=n;box.appendChild(s)})});

  /* Contadores al entrar en pantalla */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;io.unobserve(e.target);
    var el=e.target,n=+el.dataset.n,s=el.dataset.s||'',st=performance.now();
    if(reduce){el.textContent=n+s;return}
    (function f(now){var p=Math.min((now-st)/1100,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(st);
  })},{threshold:.6});
  $$('[data-n]').forEach(function(el){io.observe(el)});

  /* Panel NOC simulado */
  var pts=[],N=40,v=50;
  for(var i=0;i<N;i++){v=Math.max(15,Math.min(80,v+(Math.random()-.5)*14));pts.push(v)}
  var hosts=['core-sc-01','edge-vn-14','agg-cc-07','olt-ar-22'];
  function draw(){
    $('#area').setAttribute('points',pts.map(function(y,i){return (i*300/(N-1)).toFixed(1)+','+(90-y).toFixed(1)}).join(' '));
  }
  function tick(){
    v=Math.max(15,Math.min(80,v+(Math.random()-.5)*14));pts.push(v);pts.shift();draw();
    $('#k2').textContent=(18+v/4+Math.random()*3).toFixed(0);
    $('#k3').textContent=(99.9-Math.random()*.08).toFixed(2)+'%';
    $('#clock').textContent=new Date().toLocaleTimeString(lang==='en'?'en-US':'es-CL');
    var h=hosts.slice().sort(function(){return Math.random()-.5}).slice(0,3);
    $('#alarms').innerHTML=h.map(function(n,i){var w=(i===2&&v>60);return '<li><span>'+n+'</span><span class="tag '+(w?'warn':'ok')+'">'+T(w?'Atención':'Normal')+'</span></li>'}).join('');
  }
  tick();draw();
  if(!reduce)setInterval(tick,1800);

  /* Proyectos con diagrama de flujo */
  var cases=[
    {t:'Plataforma web de operaciones',g:'Entel · Fullstack',d:'Aplicación corporativa para el área de operaciones: métricas de calidad de red de 10 mil equipos en tiempo real y ejecución de comandos remotos en interfaces de red. La usan 2 equipos del NOC.',f:['Angular','API REST Node/Express','Microservicios Flask','PostgreSQL / MySQL'],s:['Angular','Node.js','Python','Docker']},
    {t:'Monitoreo de infraestructura crítica',g:'Entel · Observabilidad',d:'Alarmas en servidores Linux y Windows y dashboards de KPIs, tráfico de red y estado de procesos, consolidados para un NOC de alta disponibilidad.',f:['Servidores Linux/Windows','Nagios (alarmas)','Splunk (SPL)','Dashboards NOC'],s:['Nagios','Splunk','Bash','Python']},
    {t:'Automatización RPA de reportes',g:'Entel · Automatización',d:'Reemplazó la manipulación manual de 5 reportes diarios por parte de los usuarios de incidentes. Incluye especificaciones técnicas, diagramas de procesos y modelo de datos.',f:['5 reportes diarios','Python + Selenium','Datos procesados','Usuarios de incidentes'],s:['Python','Selenium','SQL']},
    {t:'Conectores de campañas digitales',g:'Falabella · Datos',d:'Extracción y procesamiento automático de campañas desde Facebook Business y Google Ads, con dashboards de KPIs que mejoraron la visibilidad de la gerencia.',f:['Facebook Business + Google Ads','Conectores','Base de datos','Dashboards de KPIs'],s:['APIs REST','SQL','Dashboards']}
  ];
  $('#cases').innerHTML=cases.map(function(c){
    return '<article class="case"><span class="tg">'+c.g+'</span><h3>'+c.t+'</h3><div class="flow" role="img" aria-label="Flujo: '+c.f.join(', ')+'">'+c.f.map(function(n){return '<span class="node">'+n+'</span>'}).join('<span class="arr" aria-hidden="true">›</span>')+'</div><p>'+c.d+'</p><div class="stack">'+c.s.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div></article>';
  }).join('')+'<article class="case"><span class="tg">Código abierto</span><h3>Más código en GitHub</h3><p>Repositorios y experimentos personales.</p><a class="btn ghost" style="align-self:flex-start" href="https://github.com/emilioCa" target="_blank" rel="noopener">Ver GitHub ↗</a></article>';

  /* Texto que cambia en el hero */
  var ph=PH.es,pi=0,ty=$('#typed');
  function type(txt,done){var i=0;(function s(){ty.textContent=txt.slice(0,i++);if(i<=txt.length)setTimeout(s,55);else setTimeout(done,1800)})()}
  function erase(done){var i=ty.textContent.length;(function s(){ty.textContent=ty.textContent.slice(0,--i);if(i>0)setTimeout(s,25);else done()})()}
  if(!reduce)setTimeout(function loop(){erase(function(){pi=(pi+1)%ph.length;type(ph[pi],function(){erase(function(){pi=(pi+1)%ph.length;type(ph[pi],loop)})})})},1800);

  /* Al imprimir se muestran todos los cargos (scripts/build.mjs genera así el CV en PDF) */
  addEventListener('beforeprint',function(){$$('.job').forEach(function(d){d.open=true})});

  /* Idioma ES / EN */
  var lang='es';
  function T(s){return lang==='en'&&D&&D[s]!==undefined?D[s]:s}
  var store=new WeakMap(),SKIP='#alarms,#clock,#typed,#lang,.kpi b,[data-n]';
  function setLang(l){
    lang=l;document.documentElement.lang=l;
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,L=[];
    while((n=w.nextNode()))L.push(n);
    L.forEach(function(n){
      var p=n.parentNode;if(!p||/^(SCRIPT|STYLE)$/.test(p.nodeName)||p.closest(SKIP))return;
      var o=store.get(n);if(o===undefined){o=n.nodeValue;store.set(n,o)}
      var k=o.trim();if(!k)return;
      var t=l==='en'&&D[k]!==undefined?D[k]:k;
      n.nodeValue=o.replace(k,function(){return t});
    });
    $$('[aria-label]').forEach(function(e){
      if(e.id==='lang')return;
      var o=e.dataset.es||(e.dataset.es=e.getAttribute('aria-label'));
      e.setAttribute('aria-label',l==='en'?(D[o]!==undefined?D[o]:o.replace(/^Flujo:/,'Flow:')):o);
    });
    document.title=l==='en'?'Emilio Calisto Martínez · Fullstack Developer':'Emilio Calisto Martínez · Desarrollador Fullstack';
    $('meta[name=description]').content=l==='en'?'Portfolio of Emilio Calisto: backend and fullstack developer with 6+ years building APIs, automation and production monitoring.':'Portafolio de Emilio Calisto: backend y fullstack con +6 años de experiencia en APIs, automatización y monitoreo en producción.';
    var b=$('#lang');b.textContent=l==='en'?'ES':'EN';b.setAttribute('aria-label',l==='en'?'Cambiar a español':'Switch to English');
    $$('[data-n]').forEach(function(e){
      if(e.dataset.s&&(e.dataset.s.trim()==='mil'||e.dataset.s==='k')){e.dataset.s=l==='en'?'k':' mil';if(e.textContent!=='0')e.textContent=e.dataset.n+e.dataset.s}
    });
    $$('.pdf').forEach(function(a){a.setAttribute('href','cv/emilio-calisto-cv-'+l+'.pdf')});
    ph=PH[l];pi=0;ty.textContent=ph[0];tick();
    try{localStorage.setItem('lang',l)}catch(e){}
  }
  $('#lang').addEventListener('click',function(){setLang(lang==='en'?'es':'en')});
  var sl='es';try{sl=localStorage.getItem('lang')||'es'}catch(e){}
  if(sl==='en')setLang('en');

  /* Progreso y navegación activa */
  var bar=$('#progress'),links=$$('.nav nav a');
  addEventListener('scroll',function(){
    var h=document.documentElement;bar.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';
  },{passive:true});
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
  $$('section').forEach(function(s){so.observe(s)});
})();
