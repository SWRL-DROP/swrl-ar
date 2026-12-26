'use strict';
const $=id=>document.getElementById(id);
const engine=window.PlanterStreetEngine,canvas=$('view'),ctx=canvas.getContext('2d');
const MAX_OBJECTS=100,MAX_ROW=80;
const defaultStyle=()=>({model:'rect54',finish:0,recipe:0,custom:null,yaw:25,elevation:12});
const defaultDraft=()=>({style:defaultStyle(),size:12,nearSize:14,farSize:4,length:40,spacing:10});
const clone=x=>structuredClone(x),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const num=(x,d,a,b)=>Number.isFinite(x)?clamp(x,a,b):d;
const state={objects:[],selectedId:null,tool:'select',draft:defaultDraft(),nextId:1,pendingStart:null,showBefore:false,guides:true,source:'',photoName:'',currentPhoto:null,sample:null};
let photo=new Image(),undoStack=[],drag=null,lastDraw=[],renderTimer=null,renderingKey=null,renderQueue=[];
const sprites=new Map(),renderErrors=new Map();
let lastStyleStatus='';
const modelById=id=>engine.models.find(x=>x.id===id);
const active=()=>state.objects.find(o=>o.id===state.selectedId)||null;
const target=()=>active()||state.draft;
const targetType=()=>active()?.type||(state.tool==='row'?'row':'single');
const keyFor=s=>JSON.stringify([s.model,s.finish,s.recipe,s.custom,s.yaw,s.elevation]);
const styleName=s=>modelById(s.model)?.name||s.model;
const mountKind=s=>modelById(s.model)?.basket?'hanging':s.model==='sconce'?'wall':'ground';
const anchorWords=s=>mountKind(s)==='hanging'?'hanging hook':mountKind(s)==='wall'?'top centre of the wall mounting point':'ground position';
const finishName=s=>engine.finishes[s.finish]?.name||'Finish';
const plantingName=s=>s.custom?'Imported custom arrangement':engine.recipes[s.recipe];
const objectName=o=>o.type==='row'?'Row '+o.id:'Planter '+o.id;
function newSingle(p,style=state.draft.style,size=state.draft.size){return {id:state.nextId++,type:'single',x:p.x,y:p.y,size,style:clone(style)}}
function newRow(a,b,style=state.draft.style,params=state.draft){return {id:state.nextId++,type:'row',a:clone(a),b:clone(b),nearSize:params.nearSize,farSize:params.farSize,length:params.length,spacing:params.spacing,style:clone(style)}}
function rowPoints(o){
 if(!o||o.type!=='row')return [];
 const n=Math.min(MAX_ROW,Math.floor(o.length/o.spacing)+1),k=Math.max(.0125,o.farSize/o.nearSize),out=[];
 for(let i=0;i<n;i++){const t=Math.min(1,i*o.spacing/o.length),s=t/(k*(1-t)+t),size=o.nearSize/(1-t+t/k);out.push({x:o.a.x+(o.b.x-o.a.x)*s,y:o.a.y+(o.b.y-o.a.y)*s,size,id:o.id,index:i,style:o.style,type:'row'})}
 return out;
}
function objectCount(o){return o.type==='row'?rowPoints(o).length:1}
function placements(){
 return state.objects.flatMap(o=>o.type==='row'?rowPoints(o):[{x:o.x,y:o.y,size:o.size,id:o.id,index:0,style:o.style,type:'single'}]);
}
function snapshot(){return {objects:clone(state.objects),selectedId:state.selectedId,tool:state.tool,draft:clone(state.draft),nextId:state.nextId}}
function remember(){undoStack.push(snapshot());if(undoStack.length>40)undoStack.shift();$('undo').disabled=false}
function syncList(){
 const node=$('layoutList');node.replaceChildren();
 $('itemCount').textContent=state.objects.length+' layout item'+(state.objects.length!==1?'s':'');
 if(!state.objects.length){const p=document.createElement('p');p.className='hint empty-list';p.textContent='No placed planters yet. Choose a model and add one to the photo.';node.append(p);return}
 for(const o of state.objects){
  const b=document.createElement('button');b.type='button';b.className='layout-item';b.setAttribute('aria-pressed',String(o.id===state.selectedId));
  const sw=document.createElement('span');sw.className='layout-swatch';sw.style.background=engine.finishes[o.style.finish].hex;
  const text=document.createElement('span');const title=document.createElement('strong');title.textContent=objectName(o)+' · '+styleName(o.style);const sub=document.createElement('small');sub.textContent=finishName(o.style)+' · '+(o.type==='row'?objectCount(o)+' at '+o.spacing+' ft':'Individual')+' · '+plantingName(o.style);text.append(title,sub);
  const end=document.createElement('span');end.className='item-edit';end.textContent=o.id===state.selectedId?'Selected':'Edit';
  b.append(sw,text,end);b.onclick=()=>selectObject(o.id);node.append(b);
 }
}
function sync({list=true}={}){
 const o=active(),t=target(),s=t.style,type=targetType();
 const editing=!!o;
 $('singleMode').setAttribute('aria-pressed',String(state.tool==='single'&&!editing));
 $('rowMode').setAttribute('aria-pressed',String(state.tool==='row'&&!editing));
 $('selectMode').setAttribute('aria-pressed',String(state.tool==='select'));
 $('singleBtn').setAttribute('aria-pressed',String(state.tool==='single'&&!editing));
 $('rowBtn').setAttribute('aria-pressed',String(state.tool==='row'&&!editing));
 $('editorTitle').textContent=editing?'Editing '+objectName(o):type==='row'?'New planter row':'New individual planter';
 $('editorHelp').textContent=editing?'Changes only affect this '+(o.type==='row'?'row':'planter')+'. Add another to select a different design.':'Choose your design, then place it on the photo.';
 $('model').value=s.model;const m=modelById(s.model);$('modelPlacement').textContent=(m?.dims?'Size: '+m.dims+' · ':'')+(mountKind(s)==='hanging'?'Click the hanging hook location. Chains are shown; provide an appropriate support.':mountKind(s)==='wall'?'Click the top centre of the wall mounting point. Face the sconce toward the photo.':'Click the ground position. Adjust width and angle to suit the photo.');const imported=$('recipe').querySelector('option[value="custom"]');imported.hidden=!s.custom;$('recipe').value=s.custom?'custom':String(s.recipe);
 $('finishLabel').textContent='Colour: '+finishName(s);$('finishes').querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('selected',i===s.finish);b.setAttribute('aria-pressed',String(i===s.finish))});
 $('yaw').value=s.yaw;$('yawVal').textContent=s.yaw+'°';$('elev').value=s.elevation;$('elevVal').textContent=s.elevation+'°';
 $('rowFields').hidden=type!=='row';$('singleFields').hidden=type!=='single';
 if(type==='row'){
  $('near').value=t.nearSize;$('far').value=t.farSize;$('length').value=t.length;$('spacing').value=t.spacing;
  $('nearVal').textContent=t.nearSize+'%';$('farVal').textContent=t.farSize+'%';
 }else{$('singleSize').value=t.size;$('singleVal').textContent=t.size+'%'}
 $('pickRow').textContent=editing?'Reset endpoints':'Set row endpoints';$('flipRow').disabled=!editing||o.type!=='row';
 $('delete').disabled=!editing;$('duplicate').disabled=!editing||state.objects.length>=MAX_OBJECTS;$('ungroup').hidden=!editing||o.type!=='row';$('ungroup').disabled=!editing||o.type!=='row'||state.objects.length-1+objectCount(o)>MAX_OBJECTS;
 $('cancel').hidden=state.tool==='select';$('undo').disabled=!undoStack.length;$('clear').disabled=!state.objects.length;
 $('before').setAttribute('aria-pressed',String(state.showBefore));$('after').setAttribute('aria-pressed',String(!state.showBefore));$('guides').setAttribute('aria-pressed',String(state.guides));$('guides').textContent=state.guides?'Guides on':'Guides off';
 $('source').textContent=state.source;
 let warn='';if(type==='row'){
  const m=modelById(s.model);
  if(t.spacing<Math.max(m.w,m.d)/12)warn='Spacing is less than the nominal planter dimensions; increase it to reduce overlaps.';
  if(Math.floor(t.length/t.spacing)+1>MAX_ROW)warn='Maximum '+MAX_ROW+' planters per row in this prototype. Adjust the length or spacing.';
 }
 $('spacingWarning').textContent=warn;
 if(list)syncList();
 countDetails();updateStatus();
}
function countDetails(){
 const p=placements(),rows=state.objects.filter(o=>o.type==='row').length,singles=state.objects.length-rows;
 $('count').textContent=p.length;$('rowOut').textContent=rows;$('singleOut').textContent=singles;$('modelOut').textContent=new Set(p.map(x=>x.style.model)).size;
 $('countLine').textContent=p.length+' planter'+(p.length!==1?'s':'')+' · '+rows+' row'+(rows!==1?'s':'')+' · '+singles+' individual';
}
function help(s){$('viewHelp').textContent=s}
function selectObject(id,doDraw=true){
 const o=state.objects.find(v=>v.id===id);if(!o)return;
 state.selectedId=id;state.tool='select';state.pendingStart=null;state.showBefore=false;
 // Use the last selected concept as the starting point for the next independent item.
 state.draft.style=clone(o.style);
 state.draft.size=o.type==='single'?o.size:state.draft.size;
 if(o.type==='row')for(const k of ['nearSize','farSize','length','spacing'])state.draft[k]=o[k];
 help(o.type==='row'?'Drag either endpoint, or drag the row on the photo. Edit its design in the panel.':'Drag this planter to reposition it. Edit its design in the panel.');
 sync();if(doDraw)draw();requestRenders();
}
function startTool(tool,keepSelectedStyle=true){
 const o=active();if(o&&keepSelectedStyle)state.draft.style=clone(o.style);
 state.selectedId=null;state.tool=tool;state.pendingStart=null;state.showBefore=false;
 if(tool==='single')help('Click or tap the '+anchorWords(state.draft.style)+' where you want the new planter.');
 else if(tool==='row')help('Click the closest '+anchorWords(state.draft.style)+' (A), then the farthest endpoint (B).');
 else help('Select any placed planter or row to edit or drag it, or add a new one.');
 sync();draw();requestRenders();
}
function place(p){
 if(state.objects.length>=MAX_OBJECTS){help('Layout limit reached. Delete an item before adding another.');return}
 if(state.tool==='single'){
  remember();const o=newSingle(p);state.objects.push(o);selectObject(o.id);return;
 }
 if(state.tool==='row'){
  if(!state.pendingStart){state.pendingStart=p;help('Now click the farthest planter position (B).');draw();return}
  if(distance(p,state.pendingStart)<Math.max(10,canvas.width*.012)){help('Choose a second endpoint farther away.');return}
  remember();const o=newRow(state.pendingStart,p);state.objects.push(o);state.pendingStart=null;selectObject(o.id);
 }
}
function markFieldStart(){if(active())remember()}
function changeStyle(patch,{record=true}={}){
 const o=active();if(record&&o)remember();
 Object.assign(target().style,patch);sync();draw();requestRenders();if(patch.model){const kind=mountKind(target().style);if(!o)help('Click the '+anchorWords(target().style)+(state.tool==='row'?' for A and then B.':' to place this planter.'));else if(kind!=='ground')help('Drag the planter to its '+anchorWords(target().style)+'.')}
}
function changeSetting(name,value,{record=false,quick=false}={}){
 const o=active();if(record&&o)remember();
 target()[name]=value;sync({list:!quick});draw();if(!quick)requestRenders();
}
function requiredStyles(){
 const arr=state.objects.map(o=>o.style);
 if(!active()||state.tool!=='select')arr.unshift(state.draft.style);else arr.unshift(active().style);
 const m=new Map();for(const s of arr)m.set(keyFor(s),clone(s));return m;
}
function photosReady(){return !!(photo?.complete&&photo.naturalWidth)}
function allPlacedReady(){return placements().every(p=>sprites.has(keyFor(p.style)))}
function updateStatus(){
 const s=target().style,key=keyFor(s);let txt;
 if(renderErrors.has(key))txt='Model could not render: '+renderErrors.get(key)+' (retry below).';
 else if(sprites.has(key))txt='3D '+styleName(s)+' · '+finishName(s)+' · '+(s.custom?'Custom full bloom':plantingName(s));
 else txt='Preparing the selected 3D planter…';
 if(txt!==lastStyleStatus){$('renderStatus').textContent=txt;lastStyleStatus=txt}
 $('retryRender').hidden=!renderErrors.has(key);
 const total=state.objects.filter(o=>!sprites.has(keyFor(o.style))).length;
 $('renderBadge').textContent=total?total+' layout item'+(total===1?'':'s')+' rendering…':'3D preview ready';
 $('renderBadge').classList.toggle('busy',total>0);
 $('export').disabled=!photosReady()||!allPlacedReady();
 $('loading').hidden=photosReady();
}
function requestRenders(delay=140){
 clearTimeout(renderTimer);renderTimer=setTimeout(runQueue,delay);
 updateStatus();
}
async function runQueue(){
 if(renderingKey)return;
 const needed=requiredStyles();renderQueue=[...needed].filter(([k])=>!sprites.has(k)&&!renderErrors.has(k));
 const job=renderQueue.shift();if(!job){updateStatus();return}
 const [key,s]=job;renderingKey=key;
 try{
  const sprite=await engine.renderSprite({id:s.model,finish:s.finish,recipe:s.recipe,custom:s.custom,yaw:s.yaw,elevation:s.elevation});
  sprites.set(key,sprite);
  // Avoid proliferating angle variants; keep all currently placed designs.
  if(sprites.size>70){
   const retain=requiredStyles();for(const k of sprites.keys())if(sprites.size>60&&!retain.has(k))sprites.delete(k);
  }
 }catch(e){renderErrors.set(key,String(e.message||e));console.error(e)}
 finally{
  renderingKey=null;updateStatus();draw();setTimeout(runQueue,0);
 }
}
function creditText(){
 return state.sample?[state.source]:[];
}
function drawCredit(c,W,H){
 const lines=creditText();if(!lines.length)return;
 c.save();const fs=Math.max(12,Math.round(W*.010));c.font=fs+'px Arial';c.textAlign='left';c.textBaseline='top';
 const max=W-34;const out=[];
 for(const l of lines){let words=l.split(' '),line='';for(const word of words){const next=line?line+' '+word:word;if(c.measureText(next).width>max&&line){out.push(line);line=word}else line=next}if(line)out.push(line)}
 const h=out.length*fs*1.35+15, y=H-h-8;c.fillStyle='rgba(10,29,19,.88)';c.fillRect(7,y,Math.min(W-14,Math.max(...out.map(l=>c.measureText(l).width))+22),h);
 c.fillStyle='#fff';out.forEach((l,i)=>c.fillText(l,17,y+8+i*fs*1.35,max));c.restore();
}
function guideHandle(c,x,y,label,W){
 const r=Math.max(10,W*.009);c.fillStyle='#e0f4ca';c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();c.strokeStyle='#244d38';c.lineWidth=Math.max(2,W/700);c.stroke();c.fillStyle='#244d38';c.font='bold '+Math.round(r)+'px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(label,x,y);
}
function draw(targetCanvas=canvas,c=ctx,showGuides=state.guides,before=state.showBefore,exporting=false){
 if(!photosReady())return;
 const W=targetCanvas.width,H=targetCanvas.height;
 c.clearRect(0,0,W,H);c.drawImage(photo,0,0,W,H);if(targetCanvas===canvas)lastDraw=[];
 if(!before){
  // Larger/nearer planters cover background ones. Tie-break by ground Y.
  const pts=placements().sort((a,b)=>a.size-b.size||a.y-b.y);
  for(const pt of pts){
   const baseX=pt.x*W,baseY=pt.y*H,potwidth=pt.size/100*W,sprite=sprites.get(keyFor(pt.style));
   if(!sprite){
    if(showGuides){c.save();c.fillStyle='#e8f2cddd';c.strokeStyle='#244d38';c.lineWidth=2;c.beginPath();c.arc(baseX,baseY,Math.max(10,potwidth*.10),0,Math.PI*2);c.fill();c.stroke();c.restore()}
    if(targetCanvas===canvas)lastDraw.push({id:pt.id,x:baseX-potwidth*.5,y:mountKind(pt.style)==='ground'?baseY-potwidth*.6:baseY,w:potwidth,h:potwidth*.6,baseX,baseY});
    continue;
   }
   const scale=potwidth/sprite.potPixels,w=sprite.canvas.width*scale,h=sprite.canvas.height*scale,x=baseX-sprite.anchorX*scale,y=baseY-sprite.anchorY*scale;
   if(mountKind(pt.style)==='ground'){c.save();c.translate(baseX,baseY);c.scale(1,.25);const shadow=c.createRadialGradient(potwidth*.10,potwidth*.01,1,potwidth*.10,potwidth*.01,potwidth*.62);shadow.addColorStop(0,'rgba(12,23,15,.38)');shadow.addColorStop(.35,'rgba(12,23,15,.20)');shadow.addColorStop(1,'rgba(12,23,15,0)');c.fillStyle=shadow;c.fillRect(-potwidth,-potwidth,2*potwidth,2*potwidth);c.restore();}
   c.drawImage(sprite.canvas,x,y,w,h);
   if(targetCanvas===canvas)lastDraw.push({x,y,w,h,id:pt.id,baseX,baseY});
   if(showGuides&&pt.id===state.selectedId&&pt.type==='single'){c.save();c.strokeStyle='#effad3';c.shadowColor='#123025';c.shadowBlur=3;c.lineWidth=Math.max(2,W/520);c.setLineDash([8,6]);c.strokeRect(x,y,w,h);c.restore()}
  }
  const selected=active();
  if(showGuides&&selected?.type==='row'){
   c.save();c.shadowBlur=3;c.shadowColor='#000';c.strokeStyle='rgba(239,255,209,.94)';c.lineWidth=Math.max(2,W/650);c.setLineDash([10,8]);c.beginPath();c.moveTo(selected.a.x*W,selected.a.y*H);c.lineTo(selected.b.x*W,selected.b.y*H);c.stroke();c.setLineDash([]);guideHandle(c,selected.a.x*W,selected.a.y*H,'A',W);guideHandle(c,selected.b.x*W,selected.b.y*H,'B',W);c.restore();
  }
  if(showGuides&&state.pendingStart){c.save();guideHandle(c,state.pendingStart.x*W,state.pendingStart.y*H,'A',W);c.restore()}
 }
 if(exporting||state.sample)drawCredit(c,W,H);
 if(targetCanvas===canvas){countDetails();updateStatus()}
}
function coords(e){
 const r=canvas.getBoundingClientRect(),aspect=canvas.width/canvas.height,actualW=Math.min(r.width,r.height*aspect),actualH=actualW/aspect;
 if(actualW<=0||actualH<=0)return{x:0,y:0};
 return{x:clamp((e.clientX-r.left-(r.width-actualW)/2)/actualW,0,1),y:clamp((e.clientY-r.top-(r.height-actualH)/2)/actualH,0,1)};
}
function distance(a,b){return Math.hypot((a.x-b.x)*canvas.width,(a.y-b.y)*canvas.height)}
function translate(o,dx,dy){
 if(o.type==='single'){o.x=clamp(o.x+dx,0,1);o.y=clamp(o.y+dy,0,1);return}
 const minx=Math.min(o.a.x,o.b.x),maxx=Math.max(o.a.x,o.b.x),miny=Math.min(o.a.y,o.b.y),maxy=Math.max(o.a.y,o.b.y);
 dx=clamp(dx,-minx,1-maxx);dy=clamp(dy,-miny,1-maxy);
 o.a.x+=dx;o.b.x+=dx;o.a.y+=dy;o.b.y+=dy;
}
canvas.addEventListener('pointerdown',e=>{
 if(state.showBefore||!photosReady()||e.button>0)return;
 const p=coords(e);canvas.setPointerCapture(e.pointerId);
 if(state.tool!=='select'){place(p);return}
 let o=active(),which;
 if(o?.type==='row'){
  if(distance(p,o.a)<canvas.width*.023)which='a';else if(distance(p,o.b)<canvas.width*.023)which='b';
  if(which){drag={id:o.id,kind:which,last:p,saved:false};return}
 }
 const X=p.x*canvas.width,Y=p.y*canvas.height;
 const hit=[...lastDraw].reverse().find(r=>X>=r.x&&X<=r.x+r.w&&Y>=r.y&&Y<=r.y+r.h);
 if(hit){selectObject(hit.id);drag={id:hit.id,kind:'move',last:p,saved:false}}
 else{state.selectedId=null;sync();draw();help('Select any planter or add a new one.')}
});
canvas.addEventListener('pointermove',e=>{
 if(!drag)return;const o=state.objects.find(v=>v.id===drag.id);if(!o)return;
 const p=coords(e);if(distance(p,drag.last)<1)return;if(!drag.saved){remember();drag.saved=true}
 if(drag.kind==='a'||drag.kind==='b')o[drag.kind]=p;else translate(o,p.x-drag.last.x,p.y-drag.last.y);
 drag.last=p;draw();
});
for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,()=>{drag=null});
function removeSelected(){if(!active())return;remember();state.objects=state.objects.filter(o=>o.id!==state.selectedId);state.selectedId=null;state.tool='select';state.pendingStart=null;sync();draw();requestRenders();help('Item deleted. Select or add another planter.')}
function duplicateSelected(){const a=active();if(!a||state.objects.length>=MAX_OBJECTS)return;remember();const b=clone(a);b.id=state.nextId++;translate(b,.035,.035);state.objects.push(b);selectObject(b.id)}
function ungroup(){const row=active();if(!row||row.type!=='row')return;const pts=rowPoints(row);if(state.objects.length-1+pts.length>MAX_OBJECTS)return;remember();let at=state.objects.findIndex(o=>o.id===row.id);let singles=pts.map(p=>newSingle(p,row.style,p.size));state.objects.splice(at,1,...singles);selectObject(singles[0].id);help('Row separated into '+singles.length+' editable individual planters.')}
function undo(){if(!undoStack.length)return;Object.assign(state,undoStack.pop());state.pendingStart=null;if(state.selectedId!==null)state.tool='select';state.showBefore=false;sync();draw();requestRenders();help('Last layout change undone.')}
function clearLayout(){if(!state.objects.length)return;remember();state.objects=[];state.selectedId=null;state.pendingStart=null;state.tool='single';state.showBefore=false;sync();draw();requestRenders();help('Layout cleared. Click the photo to place a new planter.')}
canvas.addEventListener('keydown',e=>{
 if(e.key==='Escape'){startTool('select');return}
 const o=active();if(!o)return;const amount=e.shiftKey?.0025:.01;
 const movement={ArrowLeft:[-amount,0],ArrowRight:[amount,0],ArrowUp:[0,-amount],ArrowDown:[0,amount]};
 if(movement[e.key]){e.preventDefault();remember();translate(o,...movement[e.key]);draw()}
 else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();removeSelected()}
});
$('singleMode').onclick=$('singleBtn').onclick=()=>startTool('single');
$('rowMode').onclick=$('rowBtn').onclick=()=>startTool('row');
$('selectMode').onclick=$('cancel').onclick=()=>startTool('select');
$('undo').onclick=undo;$('clear').onclick=clearLayout;$('delete').onclick=removeSelected;$('duplicate').onclick=duplicateSelected;$('ungroup').onclick=ungroup;
$('flipRow').onclick=()=>{const o=active();if(o?.type!=='row')return;remember();[o.a,o.b]=[o.b,o.a];[o.nearSize,o.farSize]=[o.farSize,o.nearSize];sync();draw()};
$('pickRow').onclick=()=>{
 const o=active();if(o?.type==='row'){
  // Keep the old row visible while a new pair of endpoints is chosen; replace it only when both are complete.
  state.tool='resetRow';state.pendingStart=null;state.showBefore=false;help('Click the new nearest endpoint (A), then the far endpoint (B).');sync();draw();
 }else startTool('row');
};
// Reuse placement logic for replacing an existing row without deleting other items.
const addPlace=place;
place=function(p){
 if(state.tool!=='resetRow')return addPlace(p);
 const o=active();if(o?.type!=='row'){startTool('row');return}
 if(!state.pendingStart){state.pendingStart=p;help('Now click the new far endpoint (B).');draw();return}
 if(distance(p,state.pendingStart)<Math.max(10,canvas.width*.012)){help('Choose a second endpoint farther away.');return}
 remember();o.a=state.pendingStart;o.b=p;state.pendingStart=null;selectObject(o.id);
};
$('before').onclick=()=>{state.showBefore=true;sync({list:false});draw()};
$('after').onclick=()=>{state.showBefore=false;sync({list:false});draw()};
$('guides').onclick=()=>{state.guides=!state.guides;sync({list:false});draw()};
engine.models.forEach(m=>$('model').append(new Option(m.name,m.id)));
engine.recipes.forEach((r,i)=>$('recipe').append(new Option(r,String(i))));
const customOption=new Option('Imported custom design','custom');customOption.hidden=true;$('recipe').append(customOption);
engine.finishes.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.className='swatch';b.style.background=f.hex;b.title=f.name;b.setAttribute('aria-label',f.name);b.onclick=()=>changeStyle({finish:i});$('finishes').append(b)});
$('model').onchange=()=>changeStyle({model:$('model').value,custom:null});
$('recipe').onchange=()=>{if($('recipe').value!=='custom')changeStyle({recipe:Number($('recipe').value),custom:null})};
$('importDesign').onclick=()=>{try{const d=engine.parseDesign($('designLink').value);changeStyle({model:d.id,finish:d.finish,custom:d.plants});$('designStatus').textContent='Custom design loaded for this '+(targetType()==='row'?'row':'planter')+'.'}catch(e){$('designStatus').textContent=e.message}};
function attachRange(id,apply){
 const el=$(id);el.addEventListener('pointerdown',markFieldStart);el.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(e.key))markFieldStart()});
 el.addEventListener('input',()=>apply(+el.value));el.addEventListener('change',()=>sync());
}
attachRange('yaw',v=>changeStyle({yaw:v},{record:false}));attachRange('elev',v=>changeStyle({elevation:v},{record:false}));
attachRange('singleSize',v=>changeSetting('size',num(v,12,.5,35),{quick:true}));
attachRange('near',v=>changeSetting('nearSize',num(v,14,2,35),{quick:true}));
attachRange('far',v=>changeSetting('farSize',num(v,4,.5,35),{quick:true}));
for(const id of ['length','spacing']){
 const el=$(id);
 el.addEventListener('change',()=>{let v=parseFloat(el.value);changeSetting(id,num(v,target()[id],id==='length'?1:2,id==='length'?1000:100),{record:true})});
}
$('retryRender').onclick=()=>{renderErrors.delete(keyFor(target().style));requestRenders(0)};
function loadImage(url){
 return new Promise((resolve,reject)=>{const im=new Image();if(/^https:/i.test(url))im.crossOrigin='anonymous';im.onload=()=>resolve(im);im.onerror=()=>reject(Error('This photo cannot be loaded by your browser. Try another view or upload your own image.'));im.src=url});
}
async function setPhoto(url,{source,name='Site photo',sample=null}={}){
 const old=state.currentPhoto,im=await loadImage(url);photo=im;
 const max=1900,sc=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));canvas.width=Math.round(im.naturalWidth*sc);canvas.height=Math.round(im.naturalHeight*sc);
 state.currentPhoto=url;state.source=source||'Your uploaded photo · stored only in this browser';state.photoName=name;state.sample=sample;
 state.objects=[];state.selectedId=null;state.nextId=1;state.tool='single';state.pendingStart=null;state.showBefore=false;state.draft=defaultDraft();undoStack=[];
 if(sample==='street'){
  const a={x:.655,y:.86},b={x:.365,y:.467};state.objects=[newRow(a,b)];state.selectedId=state.objects[0].id;state.tool='select';help('Sample bike-lane row. Add a different individual planter or a second row to try a mixed layout.');
 }else if(sample==='entrance'){
  const s=defaultStyle(),s2={...defaultStyle(),model:'round42',finish:13,recipe:1,yaw:-10};
  state.objects=[newSingle({x:.25,y:.70},s,12),newSingle({x:.76,y:.70},s2,10)];state.selectedId=null;state.tool='select';help('Sample entrance with two different planters. Select either one to edit, or add another.');
 }else help('Choose Add individual or Add row, then click a location on your photo.');
 if(old?.startsWith('blob:')&&old!==url)URL.revokeObjectURL(old);
 sync();draw();requestRenders(0);
 $('uploadNote').textContent='Photo loaded. Replacing it starts a new layout.';
}
async function acceptFile(file){
 if(!file)return;
 if(!file.type.startsWith('image/')&&!/\.(jpe?g|png|webp|gif|heic|heif|bmp)$/i.test(file.name)){alert('Please select a JPG, PNG, WebP or another image file.');return}
 if(file.size>30*1024*1024){alert('Choose an image up to 30 MB.');return}
 const u=URL.createObjectURL(file);
 try{await setPhoto(u,{name:file.name,source:'Your uploaded photo · stored only in this browser'})}catch(e){URL.revokeObjectURL(u);alert(e.message+' If this is an HEIC image, try a JPG or PNG copy.')}
}
$('uploadBtn').onclick=()=>$('upload').click();$('cameraBtn').onclick=()=>$('camera').click();
for(const id of ['upload','camera'])$(id).onchange=e=>{const f=e.target.files[0];e.target.value='';acceptFile(f)};
const dragZone=$('dropZone');for(const type of ['dragenter','dragover','dragleave','drop'])dragZone.addEventListener(type,e=>{e.preventDefault();if(type==='dragenter'||type==='dragover')dragZone.classList.add('dragover');else dragZone.classList.remove('dragover');if(type==='drop')acceptFile(e.dataTransfer.files[0])});
document.addEventListener('paste',e=>{const f=[...e.clipboardData.files].find(x=>x.type.startsWith('image/'));if(f){e.preventDefault();acceptFile(f)}});
$('demo').onclick=()=>setPhoto(window.SAMPLE_STREET,{source:'Illustrative sample street (AI-generated)',name:'Sample street',sample:'street'}).catch(e=>alert(e.message));
$('demoEntrance').onclick=()=>setPhoto(window.SAMPLE_ENTRANCE,{source:'Illustrative sample library entrance (AI-generated)',name:'Sample library entrance',sample:'entrance'}).catch(e=>alert(e.message));
$('export').onclick=()=>{
 if(!allPlacedReady()){alert('Wait for the planter render to finish before exporting.');return}
 try{const c=document.createElement('canvas');c.width=canvas.width;c.height=canvas.height;draw(c,c.getContext('2d'),false,false,true);
 c.toBlob(blob=>{if(!blob){alert('Could not export this image. Try your own uploaded photo.');return}const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='Sybertech-Streetscape-Concept.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)},'image/png')
 }catch(e){alert('This image could not be exported: '+e.message+'. Try an uploaded photo.')}
};
function quoteSummary(){
 const groups=new Map();
 for(const o of state.objects){const s=o.style,k=JSON.stringify([s.model,s.finish,s.recipe,s.custom]),existing=groups.get(k)||{s,count:0};existing.count+=objectCount(o);groups.set(k,existing)}
 const lines=['Sybertech streetscape concept','Image: '+state.photoName,'Total: '+placements().length+' planters',''];
 for(const g of groups.values())lines.push(g.count+' × '+styleName(g.s)+' · '+finishName(g.s)+' · '+plantingName(g.s));
 for(const o of state.objects.filter(o=>o.type==='row'))lines.push(objectName(o)+': '+o.length+' ft; '+o.spacing+' ft centre-to-centre; '+objectCount(o)+' planters');
 lines.push('Concept only; confirm exact site measurements.');
 return lines.join('\n');
}
$('quoteCopy').onclick=async()=>{const s=quoteSummary();try{await navigator.clipboard.writeText(s);$('quoteCopy').textContent='Copied details';setTimeout(()=>$('quoteCopy').textContent='Copy project details',2000)}catch{prompt('Copy your project details:',s)}};
window.__streetTest={state,placements,rowPoints,draw,renderStyle:runQueue,setPhoto,engine,selectObject,startTool,place:(p)=>place(p),changeStyle,changeSetting,undo,ungroup,duplicateSelected,removeSelected,quoteSummary,translate,sprites,allPlacedReady};
sync();const initial=window.SAMPLE_ENTRANCE?{url:window.SAMPLE_ENTRANCE,source:'Illustrative sample library entrance (AI-generated)',name:'Sample library entrance',sample:'entrance'}:{url:window.SAMPLE_STREET,source:'Illustrative sample street (AI-generated)',name:'Sample street',sample:'street'};
if(!window.SAMPLE_ENTRANCE)$('demoEntrance').hidden=true;
setPhoto(initial.url,initial).catch(e=>{$('loading').textContent=e.message;console.error(e)});

