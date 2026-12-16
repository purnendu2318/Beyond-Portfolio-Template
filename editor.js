import {profile} from './profile.js';
import {themes} from './sixworlds.js';

const $=s=>document.querySelector(s);
const frame=$('iframe');
let draft, view;
const status=$('[role=status]');
function preview(){
  if(!view) return;
  view.render(draft);
  view.picker.select(draft.theme);
}
function field(parent,target,key,options){
  const label=document.createElement('label');
  label.textContent=key==='url'?'Project URL (optional)':key[0].toUpperCase()+key.slice(1);
  const input=document.createElement(options?'select':['bio','summary','detail'].includes(key)?'textarea':'input');
  if(options) options.forEach(value=>input.add(new Option(value,value)));
  if(key==='url'){input.type='url';input.pattern='https://.+';}
  if(key==='email') input.type='email';
  input.required=key!=='url';
  input.value=target[key]||'';
  input.oninput=()=>{
    target[key]=input.value;
    input.setCustomValidity(input.required&&!input.value.trim()?'Enter a value':'');
    status.textContent='';
    preview();
  };
  label.append(input);
  parent.append(label);
}
function cards(open=-1){
  $('#cards').replaceChildren();
  draft.projects.forEach((project,i)=>{
    const item=document.createElement('details');
    const heading=document.createElement('summary');
    heading.textContent='Project '+(i+1);
    item.append(heading);
    item.open=i===open;
    for(const k of ['title','stack','summary','detail','url']) field(item,project,k);
    const remove=document.createElement('button');
    remove.type='button';
    remove.textContent='Remove project';
    remove.disabled=draft.projects.length===1;
    remove.onclick=()=>{draft.projects.splice(i,1);cards();preview();};
    item.append(remove);
    $('#cards').append(item);
  });
}
function reset(){
  draft={layout:'classic',theme:'obsidian',...structuredClone(profile)};
  $('#fields').replaceChildren();
  field($('#fields'),draft,'layout',['classic','journal','gallery']);
  field($('#fields'),draft,'theme',themes);
  for(const key of ['name','role','location','headline','bio','email']) field($('#fields'),draft,key);
  cards();
  preview();
  status.textContent='';
}
$('#add').onclick=()=>{
  draft.projects.push({title:'New project',stack:'Java',summary:'Describe your project.',detail:'Add notes.',url:''});
  cards(draft.projects.length-1);
  preview();
  $('#cards details[open] input').focus();
};
$('#reset').onclick=()=>{if(confirm('Discard all edits in this tab?')) reset();};
$('form').addEventListener('invalid',event=>{
  const item=event.target.closest('details');
  if(item) item.open=true;
},true);
$('form').onsubmit=event=>{
  event.preventDefault();
  const file=new Blob(['export const profile = '+JSON.stringify(draft,null,2)+';\n'],{type:'text/javascript'});
  const link=document.createElement('a');
  link.href=URL.createObjectURL(file);
  link.download='profile.js';
  link.click();
  status.textContent='Replace profile.js in your copy with this download.';
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
$('#width').onclick=()=>{
  const narrow=!frame.style.maxWidth;
  frame.style.maxWidth=narrow?'375px':'';
  $('#width').textContent=narrow?'Full width':'Phone preview';
};
$('#top').onclick=()=>frame.contentWindow.scrollTo(0,0);
reset();
frame.onload=()=>{
  view=frame.contentWindow.portfolioPreview;
  if(!view) status.textContent='Preview failed. Serve this folder over HTTP.';
  preview();
};
frame.src='./index.html?preview';
