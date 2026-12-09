import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const env={};runInNewContext(read('web/ontology.js'),env);runInNewContext(read('web/visual.js'),env);
const v=env.SemanticVisual,o=env.SemanticOntology;
assert.equal(Object.keys(v.scenes).length,33);
for(const id of Object.keys(o.bubbles)){
  const scenes=v.scenes[id];assert.ok(scenes?.length,id);
  for(const s of scenes){
    assert.ok(s.en&&s.ru&&s.beforeLabel&&s.afterLabel,id);
    for(const phase of [0,.5,1]){
      const svg=v.draw(s,phase);assert.match(svg,/<svg /);assert.ok(!/NaN|undefined|Infinity/.test(svg),id+' '+phase);
    }
    assert.equal(v.sceneFor(id,s.id),s);
  }
}
assert.equal(v.scenes.get.length,3);assert.equal(v.scenes.keep.length,3);
assert.equal(v.sceneFor('constructor','x'),null);
assert.ok(v.scenes.let[0].beforeLabel.includes('closed'));
assert.ok(v.scenes.let[0].afterLabel.includes('open'));
assert.ok(v.compare.every(x=>v.sceneFor(x.word,x.scene)));
assert.ok(v.compare.length>=5);
assert.ok(v.quiz.every(x=>v.sceneFor(x.word,x.scene)&&x.options.includes(x.word)&&new Set(x.options).size===x.options.length));
const html=read('web/index.html');assert.ok(html.indexOf('visual.js')>=0&&html.indexOf('visual.js')<html.indexOf('app.js'));
new Script(read('web/visual.js'));new Script(read('web/app.js'));
console.log('PASS: 33 visual concepts, scenes, composition comparison, visual recall, finite SVG geometry and load order.');
