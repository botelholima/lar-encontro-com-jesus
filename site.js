(()=>{const r=document.documentElement,b=document.getElementById('theme');try{const t=localStorage.getItem('lar-site-theme');if(t==='dark'||t==='light')r.dataset.theme=t;}catch{};if(!b)return;function dark(){return r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches}function update(){b.setAttribute('aria-label',dark()?'Ativar tema claro':'Ativar tema escuro');b.title=b.getAttribute('aria-label');}update();b.addEventListener('click',()=>{r.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('lar-site-theme',r.dataset.theme)}catch{}update()});})();
/* Responsive navigation: progressive enhancement, no external dependencies. */
(()=>{
 const nav=document.getElementById('site-nav'),button=document.getElementById('menu-toggle'),header=document.querySelector('.top');
 if(!nav||!button||!header)return;
 const mobile=matchMedia('(max-width: 960px)');
 const setOpen=(open,focus=false)=>{nav.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Fechar menu de navegação':'Abrir menu de navegação');if(focus)button.focus();};
 const sync=()=>{if(!mobile.matches&&document.activeElement===button){nav.querySelector('[aria-current]')?.focus();}button.hidden=!mobile.matches;setOpen(false);};
 header.classList.add('js-nav');sync();
 if(mobile.addEventListener)mobile.addEventListener('change',sync);else mobile.addListener(sync);
 button.addEventListener('click',()=>setOpen(button.getAttribute('aria-expanded')!=='true'));
 nav.addEventListener('click',e=>{if(e.target.closest('a')&&mobile.matches)setOpen(false);});
 document.addEventListener('click',e=>{if(mobile.matches&&!header.contains(e.target))setOpen(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){setOpen(false,true);}});
 document.addEventListener('focusin',e=>{if(mobile.matches&&button.getAttribute('aria-expanded')==='true'&&!header.contains(e.target))setOpen(false);});
})();
/* Only public, signed stable releases. Set the same official public key as updates.py once. */
(()=>{
 const panels=[...document.querySelectorAll('[data-download]')];if(!panels.length)return;
 const PUBLIC_KEY_B64='q8YH4/vX0yVpzOOrRvATh9VQPfj+hNSyg2OAsCZyp9g='; // public key only; never place the private key here.
 const setStatus=(message)=>panels.forEach(p=>p.querySelector('[data-download-status]').textContent=message);
 const canonical=(v)=>{if(Array.isArray(v))return '['+v.map(canonical).join(',')+']';if(v!==null&&typeof v==='object')return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}';return JSON.stringify(v);};
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 async function trusted(m){
  if(m.schema_version!==1||m.enabled!==true||m.channel!=='stable'||m.mandatory!==false||!Number.isSafeInteger(m.release_sequence)||!Number.isSafeInteger(m.minimum_sequence)||m.minimum_sequence<0||m.minimum_sequence>m.release_sequence||!/^\d+\.\d+\.\d+$/.test(m.version||'')||!(/^[0-9a-f]{64}$/).test(m.sha256||'')||typeof m.signature!=='string')return false;
  if(typeof m.installer_url!=='string'||!/^https:\/\/github\.com\/botelholima\/lar-encontro-com-jesus\/releases\/download\/[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+\.exe$/.test(m.installer_url))return false;
  if(!PUBLIC_KEY_B64||!globalThis.crypto?.subtle)return false;
  const unsigned={...m};delete unsigned.signature;
  const key=await crypto.subtle.importKey('raw',bytes(PUBLIC_KEY_B64),{name:'Ed25519'},false,['verify']);
  return crypto.subtle.verify('Ed25519',key,bytes(m.signature),new TextEncoder().encode(canonical(unsigned)));
 }
 async function check(){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),7000);
  try{
   const response=await fetch('version.json',{cache:'no-store',credentials:'omit',redirect:'error',signal:controller.signal});if(!response.ok)throw Error('manifest');
   const raw=await response.text();if(raw.length>65536)throw Error('size');const m=JSON.parse(raw);
   if(m.schema_version===1&&m.enabled===false){setStatus('Download ainda indisponível. Acompanhe o lançamento oficial.');return;}
   if(!await trusted(m)){setStatus('Nenhum instalador oficial verificável disponível no momento.');return;}
   panels.forEach(p=>{const a=p.querySelector('[data-download-link]');a.href=m.installer_url;a.removeAttribute('aria-disabled');a.removeAttribute('role');p.querySelector('[data-download-version]').textContent='Versão '+m.version+' · Windows';p.querySelector('[data-download-status]').textContent='Instalador oficial disponível no GitHub Releases.';p.querySelector('[data-download-hash]').textContent=m.sha256;p.querySelector('[data-download-checksum]').hidden=false;});
   const title=document.querySelector('[data-release-title]'),tag=document.querySelector('[data-release-tag]'),project=document.querySelector('[data-project-status] span:last-child');
   if(title)title.textContent='Versão '+m.version;if(tag)tag.textContent='Versão oficial';if(project)project.textContent='Versão oficial '+m.version+' disponível para Windows';
  }catch{setStatus('Não foi possível verificar o download oficial. Tente novamente mais tarde.');}finally{clearTimeout(timer);}
 }
 check();
})();
