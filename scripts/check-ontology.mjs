import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const env={};runInNewContext(read('web/ontology.js'),env);
const o=env.SemanticOntology;
const expected='be have get become change grow keep hold stay lose break leave make do let put set give take bring go come move turn reach in out up down on off back away'.split(' ');
assert.equal(Object.keys(o.bubbles).length,33);
assert.deepEqual(Object.keys(o.bubbles).sort(),expected.sort());
for(const [id,b] of Object.entries(o.bubbles)){
  for(const field of ['label','type','family','core','model','metaphor','limits','status']) assert.ok(b[field],id+': '+field);
  assert.ok(b.examples.length>=2,id+' examples');
  assert.ok(b.edges.length>=2,id+' edges');
  assert.ok(b.counter.hypothesis && b.counter.example && b.counter.explanation,id+' counterexample');
  assert.ok(b.practice.prompt && b.practice.answer,id+' practice');
  for(const e of b.edges){assert.ok(o.bubbles[e.to],id+' edge target');assert.ok(o.edgeTypes[e.type],id+' edge type');assert.ok(e.why,id+' edge why');}
  for(const x of b.examples){assert.ok(x.en&&x.ru&&x.pattern&&x.mechanism,id+' example');assert.ok(o.transparency[x.transparency]);}
}
for(const [phrase,result] of Object.entries({'get a car':'HAVE','get rich':'BE','become rich':'BE','keep him out':'KEEP','stay out':'STAY','let him out':'LET','get home':'BE'})){
  const r=o.resolve(phrase);assert.ok(r,phrase);assert.ok(r.mechanism.includes(result),phrase+': '+r.mechanism);
}
assert.equal(o.resolve('  GET A CAR! ').en,'Get a car');
assert.equal(o.resolve('totally unknown phrase'),null);
assert.equal(o.resolve('constructor'),null);
assert.equal(o.questions().length,33);
assert.ok(o.bubbles.get.edges.some(e=>e.to==='have'&&e.type==='result'));
assert.ok(o.bubbles.get.edges.some(e=>e.to==='be'&&e.type==='result'));
assert.ok(o.bubbles.become.edges.some(e=>e.to==='be'&&e.type==='result'));
assert.ok(o.bubbles.keep.edges.some(e=>e.to==='out'&&e.type==='composition'));
const html=read('web/index.html');
assert.ok(html.indexOf('ontology.js')>=0&&html.indexOf('ontology.js')<html.indexOf('app.js'));
new Script(read('web/app.js'));new Script(read('web/ontology.js'));
console.log('PASS: 33 passports, typed links, normalized composition, unknown inputs, exercises, JS syntax and script load order.');

for(const q of o.questions()){assert.ok(q.options.includes(q.correct));assert.equal(new Set(q.options).size,q.options.length);assert.ok(q.options.length>=3);}
assert.ok(o.neighbors('get').some(e=>e.to==='have'&&e.direction==='outgoing'));
assert.ok(o.neighbors('have').some(e=>e.to==='get'&&e.direction==='incoming'));
assert.equal(o.neighbors('constructor').length,0);
