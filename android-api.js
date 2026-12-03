(()=>{const P=()=>Capacitor.Plugins,fs=()=>P().Filesystem,D='DATA',E='utf8',B='NovelWriter',$=s=>document.querySelector(s);
const safe=t=>(t||'Untitled').replace(/[<>:"\/\\|?*\x00-\x1f]/g,'').trim().slice(0,60)||'Untitled',pj=id=>B+'/'+id+'/project.json';
window.api={
 async list(){try{await fs().mkdir({path:B,directory:D,recursive:true})}catch(e){}const r=await fs().readdir({path:B,directory:D}),o=[];
  for(const f of r.files){if(f.type!=='directory')continue;try{const j=JSON.parse((await fs().readFile({path:pj(f.name),directory:D,encoding:E})).data);o.push({id:f.name,title:j.title||f.name,upd:j.upd,n:j.n,...j.meta})}catch(e){}}return o},
 async read(id){return JSON.parse((await fs().readFile({path:pj(id),directory:D,encoding:E})).data)},
 async write(id,d,force){try{const cur=(await fs().readFile({path:pj(id),directory:D,encoding:E})).data,bd=B+'/'+id+'/backups';let fl=[];try{fl=(await fs().readdir({path:bd,directory:D})).files.map(f=>f.name).filter(n=>/^\d+\.json$/.test(n)).sort()}catch(e){}const now=Date.now();
  if(force||!fl.length||now-parseInt(fl[fl.length-1])>3e5){await fs().writeFile({path:bd+'/'+now+'.json',data:cur,directory:D,encoding:E,recursive:true});fl.push(now+'.json');while(fl.length>10)await fs().deleteFile({path:bd+'/'+fl.shift(),directory:D})}}catch(e){}
  await fs().writeFile({path:pj(id),data:JSON.stringify(d),directory:D,encoding:E,recursive:true});return true},
 async backups(id){try{const r=await fs().readdir({path:B+'/'+id+'/backups',directory:D});return r.files.filter(f=>/^\d+\.json$/.test(f.name)).map(f=>({t:parseInt(f.name),size:f.size||0})).sort((x,y)=>y.t-x.t)}catch(e){return[]}},
 async readBackup(id,t){return JSON.parse((await fs().readFile({path:B+'/'+id+'/backups/'+parseInt(t)+'.json',directory:D,encoding:E})).data)},
 async create(t,d){const ex=new Set((await this.list()).map(x=>x.id));let id=safe(t),i=1;while(ex.has(id))id=safe(t)+' ('+(++i)+')';await this.write(id,d);return id},
 async del(id){await fs().rmdir({path:B+'/'+id,directory:D,recursive:true})},
 async base(){return 'Stored inside the app. Use Import / Export to move projects.'},
 pick(){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{const f=i.files[0];if(f){try{const d=JSON.parse(await f.text());if(!d||d.html===undefined)throw 0;await window.api.create(d.title||f.name.replace(/\.json$/i,''),d)}catch(e){alert('That file is not a Novel Writer project (project.json).')}}res()};i.oncancel=()=>res();i.click()})},
 reveal(){},theme(d){try{P().StatusBar.setBackgroundColor({color:d?'#16171a':'#fdfdfc'});P().StatusBar.setStyle({style:d?'DARK':'LIGHT'})}catch(e){}},
 onClose(f){},closeNow(){P().App.exitApp()}};
$('#pf').textContent='Import project…';$('#po').hidden=true;
new MutationObserver(()=>document.querySelectorAll('#pl .pc').forEach(c=>{if(c.dataset.x)return;c.dataset.x=1;const id=[...c.querySelectorAll('.mt')].pop().textContent.slice(8),b=document.createElement('button');b.className='dx';b.style.marginLeft='16px';b.textContent='Export';
 b.onclick=async e=>{e.stopPropagation();const t=(await fs().readFile({path:pj(id),directory:D,encoding:E})).data;await fs().writeFile({path:'project.json',data:t,directory:'CACHE',encoding:E});const u=await fs().getUri({path:'project.json',directory:'CACHE'});await P().Share.share({title:id,url:u.uri})};c.append(b)})).observe($('#pl'),{childList:true});
// back button + autosave when the app goes to the background
P().App.addListener('backButton',()=>{const ov=document.querySelector('.ov');if(ov){ov.querySelector('button:last-child').click();return}
 if($('#dv').classList.contains('open')){$('#dx').click();return}if($('#iv').classList.contains('open')){$('#ix').click();return}if(document.body.classList.contains('povm')){$('#px').click();return}if($('#tlv').classList.contains('open')){$('#tlx').click();return}if(!$('#app').hidden){$('#hm').click();return}P().App.exitApp()});
P().App.addListener('appStateChange',s=>{if(!s.isActive&&S&&dirty)saveDisk()});
// touch scrolling in Write/Edit: reuse the mouse-wheel logic
{const v=$('#vp');let ty=null;v.addEventListener('touchstart',e=>{ty=e.touches[0].clientY},{passive:true});v.addEventListener('touchmove',e=>{if(ty==null)return;const y=e.touches[0].clientY;v.dispatchEvent(new WheelEvent('wheel',{deltaY:ty-y}));ty=y},{passive:true});v.addEventListener('touchend',()=>ty=null)}
// Edit mode on a touch keyboard: pre-arm an empty "new text" span at the caret so typing lands in it
{let comp=0;document.addEventListener('compositionstart',()=>comp=1);document.addEventListener('compositionend',()=>comp=0);
 document.addEventListener('selectionchange',()=>{if(!S||mode!=='edit')return;const s=getSelection();if(!s.rangeCount||!s.isCollapsed)return;const a=s.anchorNode;if(!a||!ed.contains(a))return;
  ed.querySelectorAll('.new').forEach(n=>{if(n.textContent==='\u200b'&&!n.contains(a))n.remove()});
  const el=a.nodeType==3?a.parentElement:a;if(comp||el.closest('.new'))return;put('\u200b',1)})}
})();
