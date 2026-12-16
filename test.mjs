import test from 'node:test';
import assert from 'node:assert/strict';
import {mount, themes} from './sixworlds.js';

for(const saved of ['blueprint','old-theme',null,'blocked']) {
  test('Initialize, switch, persist and unmount with '+saved, () => {
    let stored = saved;
    const previous = Object.getOwnPropertyDescriptor(globalThis,'localStorage');
    Object.defineProperty(globalThis,'localStorage',{configurable:true,get(){
      if(saved==='blocked') throw Error('storage disabled');
      return {getItem:()=>stored,setItem:(key,value)=>{stored=value}};
    }});
    try {
      const root={dataset:{}};
      const picker={children:[],append(b){this.children.push(b)},ownerDocument:{
        createElement:()=>({dataset:{},setAttribute(k,v){this[k]=v},
          addEventListener(k,v){this[k]=v},removeEventListener(k){delete this[k]},
          remove(){picker.children.splice(picker.children.indexOf(this),1)}})
      }};
      const api=mount(root,picker);
      assert.equal(api.current,saved==='blueprint'?saved:'obsidian');
      assert.equal(picker.children.length,6);
      assert.equal(api.select('missing'),false);
      for(const b of picker.children){
        b.click({currentTarget:b});
        assert.equal(root.dataset.world,b.dataset.theme);
        assert.deepEqual(picker.children.filter(x=>x['aria-pressed']==='true'),[b]);
        if(saved!=='blocked')assert.equal(stored,b.dataset.theme);
      }
      api.destroy();
      assert.equal(picker.children.length,0);
      assert.equal(api.select('tokyo'),false);
      assert.throws(()=>mount(root,picker,{initial:'bad'}),RangeError);
      const fresh=mount(root,picker,{key:null,initial:'ivory'});
      assert.equal(fresh.current,'ivory');
      assert.equal(themes.length,6);
    } finally {
      if(previous) Object.defineProperty(globalThis,'localStorage',previous);
      else delete globalThis.localStorage;
    }
  });
}

import {profile} from './profile.js';
test('Profile has contact details and complete projects',()=>{
  for(const k of ['name','location','role','bio','headline','email']) assert(profile[k].trim(),k);
  assert.match(profile.email,/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  assert(profile.projects.length);
  for(const p of profile.projects){
    for(const k of ['title','summary','detail','stack']) assert(p[k].trim(),k);
    if(p.url) assert(['https:','http:'].includes(new URL(p.url).protocol));
  }
});

test('render layout variants, update projects and suppress unsafe links',async()=>{
  function element(tag){
    return {tag,children:[],dataset:{},append(child){this.children.push(child)},
      replaceChildren(){this.children=[]},setAttribute(){},addEventListener(){}};
  }
  const nodes=new Map();
  const doc={body:element('body'),documentElement:element('html'),createElement:element,
    querySelector(key){
      if(!nodes.has(key)) nodes.set(key,{...element(key),ownerDocument:doc});
      return nodes.get(key);
    }};
  globalThis.document=doc;
  globalThis.window={parent:null};
  globalThis.location={search:'',pathname:'/'};
  try {
    const {render}=await import('./main.js');
    for(const layout of ['classic','journal','gallery']){
      render({...profile,layout,name:'Test User',projects:[{...profile.projects[0],url:'javascript:void(0)'}]});
      assert.equal(doc.body.dataset.layout,layout);
      assert.equal(nodes.get('#monogram').textContent,'TU');
      const cards=nodes.get('#projects').children;
      assert.equal(cards.length,1);
      assert(!cards[0].children.some(child=>child.tag==='a'));
    }
  } finally {
    delete globalThis.document;
    delete globalThis.window;
    delete globalThis.location;
  }
});
import './browser.mjs';
