import {profile} from './profile.js';
import {mount} from './sixworlds.js';
const $ = selector => document.querySelector(selector);
export function render(p){
$('#projects').replaceChildren();
document.body.dataset.layout=p.layout||'classic';
document.title = p.name+' · '+p.role;
$('meta[name="description"]').content=p.bio;
$('#name').textContent=p.name;
$('#role').textContent=p.role+' / '+p.location;
$('h1').textContent=p.headline;
$('#bio').textContent=p.bio;
$('#monogram').textContent=p.name.trim().split(/\s+/).slice(0,2).map(s=>s[0]||'').join('').toUpperCase();
$('#email').href='mailto:'+encodeURIComponent(p.email).replace('%40','@');
$('#email').textContent=p.email+' ↗';
function add(parent,tag,text){
  const el=document.createElement(tag);
  el.textContent=text;
  parent.append(el);
  return el;
}
p.projects.forEach((project,i)=>{
  const card=add($('#projects'),'article','');
  add(card,'small',String(i+1).padStart(2,'0')+' / '+project.stack);
  add(card,'h3',project.title);
  add(card,'p',project.summary);
  const more=add(card,'details','');
  add(more,'summary','Project notes');
  add(more,'p',project.detail);
  if(/^https?:\/\//i.test(project.url))add(card,'a','View project ↗').href=project.url;
});
}
render(profile);
const preview = window.parent !== window && location.search === '?preview';
export const picker = mount(document.documentElement,$('.sixworlds'),{
  initial:profile.theme||'obsidian',key:preview?null:'beyond:'+location.pathname
});
if(preview) window.portfolioPreview={render,picker};
if(preview || profile.layout) document.querySelector('#edit').remove();
