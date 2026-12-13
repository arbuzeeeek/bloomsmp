'use strict';
const cfg=window.CONFIG;
const $=id=>document.getElementById(id);
document.title=cfg.serverName+' — Minecraft';
document.querySelectorAll('[data-name]').forEach(el=>el.textContent=cfg.serverName);
$('description').textContent=cfg.description;
$('ip').textContent=cfg.serverIP;
$('year').textContent=new Date().getFullYear();
function setLink(id,value){const el=$(id);try{const url=new URL(value);if(!['http:','https:'].includes(url.protocol))throw Error();el.href=url.href;el.target='_blank';el.rel='noopener noreferrer';}catch{el.setAttribute('aria-disabled','true');el.title='Link nie został jeszcze skonfigurowany';el.addEventListener('click',e=>e.preventDefault());}}
setLink('modpack',cfg.modpackUrl);setLink('discord',cfg.discordUrl);
$('copyIP').addEventListener('click',async()=>{const label=$('copyIP').querySelector('span');try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(cfg.serverIP);}else{const t=document.createElement('textarea');t.value=cfg.serverIP;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error();}label.textContent='Skopiowano!';}catch{label.textContent='Skopiuj ręcznie';}setTimeout(()=>label.textContent='Kopiuj IP',2200);});
async function refresh(){try{const r=await fetch('https://api.mcsrvstat.us/3/'+encodeURIComponent(cfg.serverIP),{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error();const d=await r.json();if(typeof d.online!=='boolean')throw Error();$('dot').className=d.online?'online':'offline';$('status').textContent=d.online?'Online':'Offline';$('players').textContent=d.online?`${d.players?.online??'—'} / ${d.players?.max??'—'}`:'— / —';}catch{$('dot').className='';$('status').textContent='Status niedostępny';$('players').textContent='— / —';}finally{setTimeout(refresh,Math.max(30000,Number(cfg.statusRefreshInterval)||60000));}}refresh();
