'use strict';
const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => [...root.querySelectorAll(q)];
function el(tag, cls='', text='') { const node=document.createElement(tag); if(cls) node.className=cls; if(text) node.textContent=text; return node; }
function add(parent, tag, cls, text) { const node=el(tag,cls,text); parent.append(node); return node; }
function link(parent,text,href,cls='text-link',external=false) { const a=add(parent,'a',cls,text); a.href=href; if(external){a.target='_blank';a.rel='noopener noreferrer';} return a; }
function detailURL(p) {return 'project.html?id='+encodeURIComponent(p.id);}
function safeImage(path) {return typeof path==='string' && /^assets\/[\w .\/-]+\.(webp|png|jpe?g|avif)$/i.test(path) && !path.includes('..');}
function photo(parent,path,alt) { if(!safeImage(path)) return false; const img=add(parent,'img','','');img.src=path;img.alt=alt;img.loading='lazy';img.decoding='async';img.addEventListener('error',()=>{const fallback=el('div','image-fallback','Photo not available');img.replaceWith(fallback);});return true; }
function visual(p) { const v=el('div','project-image'); if(!photo(v,p.image,p.title+' — project image')) {v.classList.add('project-placeholder'); const mark=add(v,'div','placeholder-mark');add(mark,'span','eyebrow',p.category.toUpperCase());add(mark,'strong','',p.title);add(mark,'small','','');mark.lastChild.textContent='PROJECT RECORD / PHOTO PENDING';}return v; }
function tags(parent, values) {if(!values?.length)return;const t=add(parent,'div','tech-stack');values.forEach(v=>add(t,'span','',v));}
function card(p,spotlight=false) {const a=el('article','project-card reveal'+(spotlight?' featured':''));a.append(visual(p));const c=add(a,'div','project-content');add(c,'span','project-status'+(p.status==='Published'?' live':''),p.status);add(c,'h3','',p.title);add(c,'p','',p.summary);tags(c,p.technologies);const links=add(c,'div','project-links');link(links,'Project details →',detailURL(p),'');if(/^https:\/\//i.test(p.url||''))link(links,'Visit site ↗',p.url,'',true);return a;}
// Homepage: cap each group at three to keep the layout manageable.
$$('[data-featured]').forEach(grid=>{const group=grid.dataset.featured;const candidates=projects.filter(p=>group==='Software'?p.category==='Software'&&p.featured:p.category!=='Software'&&p.featured);const chosen=candidates.slice(0,3);if(!chosen.length)return;grid.replaceChildren(...chosen.map((p,i)=>card(p,i===0&&p.spotlight)));});
$$('[data-project-count]').forEach(n=>{n.dataset.target=projects.length;n.textContent=projects.length;});
// Archive: search, category and status filters; category list is generated from data.
function matchesProject(p,category,status,q){return (category==='All'||(category==='Engineering'&&p.category!=='Software')||p.category===category)&&(status==='All'||p.status===status)&&[p.title,p.category,p.summary,p.year,p.status,...(p.technologies||[])].join(' ').toLowerCase().includes(q.trim().toLowerCase());}
const archive=$('#archive-grid');
if(archive){
 const search=$('#search-projects'), status=$('#status-filter'), filters=$('#category-filters'), count=$('#result-count');
 const cats=['All','Engineering',...new Set(projects.map(p=>p.category))];let category=new URLSearchParams(location.search).get('category')||'All';if(!cats.includes(category))category='All';
 [...new Set(projects.map(p=>p.status))].sort().forEach(s=>{const o=add(status,'option','',s);o.value=s;});
 function render(){const q=search.value.trim().toLowerCase();const results=projects.filter(p=>matchesProject(p,category,status.value,q));archive.replaceChildren();results.forEach(p=>archive.append(card(p)));if(!results.length)add(archive,'p','empty-state','No matching projects. Try a different search or filter.');count.textContent=`${results.length} of ${projects.length} project records`;$$('button',filters).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));observeReveals(archive);}
 cats.forEach(cat=>{const b=add(filters,'button','filter-btn',cat);b.type='button';b.dataset.category=cat;b.addEventListener('click',()=>{category=cat;render();});});
 search.addEventListener('input',render);status.addEventListener('change',render);render();
}
const detail=$('#project-detail');
if(detail){const id=new URLSearchParams(location.search).get('id');const p=projects.find(x=>x.id===id);detail.replaceChildren();if(!p){add(detail,'h1','','Project not found');add(detail,'p','','This project may have moved or the link may be incomplete.');link(detail,'Browse the archive','projects.html','btn-primary');}else{document.title=p.title+' | EnnyUnlimited';const h=add(detail,'header','detail-header');add(h,'span','eyebrow',p.category+' / '+p.year);add(h,'h1','reveal-title',p.title);add(h,'span','project-status',p.status);add(h,'p','section-intro',p.summary);tags(h,p.technologies);if(/^https:\/\//i.test(p.url||''))link(h,'Visit project ↗',p.url,'btn-primary',true);const v=visual(p);v.classList.add('detail-visual');detail.append(v);const story=add(detail,'article','detail-story');add(story,'h2','','Development story');(p.story||[]).forEach(t=>add(story,'p','reveal',t));if(p.notes?.length){add(story,'h2','','Status & next steps');const ul=add(story,'ul','detail-notes');p.notes.forEach(n=>add(ul,'li','',n));}if(p.gallery?.length){add(story,'h2','','Project gallery');const gallery=add(story,'div','photo-gallery');p.gallery.forEach(g=>{if(!safeImage(g.src))return;const f=add(gallery,'figure','');photo(f,g.src,g.alt||p.title);if(g.caption)add(f,'figcaption','',g.caption);});}if(p.resources?.some(r=>/^https:\/\//i.test(r.url||''))){add(story,'h2','','Videos & references');const refs=add(story,'div','project-links');p.resources.filter(r=>/^https:\/\//i.test(r.url||'')).forEach(r=>link(refs,r.title||'View resource ↗',r.url,'',true));}link(story,'Back to project archive →','projects.html','text-link');}}
// Shared navigation, motion and counters.
$$('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
const navbar=$('.navbar'), menu=$('.menu-toggle');
const updateNav=()=>navbar?.classList.toggle('compact',scrollY>50);updateNav();addEventListener('scroll',updateNav,{passive:true});
function closeMenu(){navbar?.classList.remove('menu-open');menu?.setAttribute('aria-expanded','false');}
menu?.addEventListener('click',()=>{const open=navbar.classList.toggle('menu-open');menu.setAttribute('aria-expanded',String(open));});$$('.navbar a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
// var is deliberately hoisted: first archive render occurs before animation initialization.
var revealObserver;
function observeReveals(root=document){if(revealObserver)$$('.reveal,.reveal-title',root).forEach(n=>revealObserver.observe(n));}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){document.documentElement.classList.add('motion-ready');revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('active',e.isIntersecting)),{threshold:0,rootMargin:'0px 0px -3% 0px'});observeReveals();const counterObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;const n=e.target,target=Number(n.dataset.target),suffix=n.dataset.suffix||'';if(!Number.isFinite(target))return;const start=performance.now();function tick(now){const t=Math.min((now-start)/1000,1);n.textContent=Math.round(target*(1-(1-t)**2))+suffix;if(t<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);counterObserver.unobserve(n);}),{threshold:.25});$$('.counter').forEach(n=>counterObserver.observe(n));}
