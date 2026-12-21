const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('const form=document.getElementById("shaneWelcome")'));
assert.ok(script,'Secondary vision handler missing');
for (const [idea,fail] of [['A community garden',false],['A community garden',true],['   ',false]]) {
 let handler, focused=false, stored;
 const field={value:idea,focus(){focused=true}};
 const feedback={textContent:''};
 const window={location:{href:'index.html'}};
 const elements={shaneWelcome:{addEventListener(type,fn){handler=fn}},welcomeIdea:field,welcomeFeedback:feedback};
 vm.runInNewContext(script,{document:{getElementById:id=>elements[id]},window,sessionStorage:{setItem(k,v){if(fail)throw Error('blocked');stored=[k,JSON.parse(v)]}}});
 let prevented=false; handler({preventDefault(){prevented=true}});
 assert.ok(prevented);
 assert.equal(field.value,idea);
 if(fail||!idea.trim()){assert.equal(window.location.href,'index.html');assert.ok(feedback.textContent);assert.equal(stored,undefined);if(fail)assert.ok(focused);}
 else {assert.equal(stored[0],'shane-welcome-v1');assert.equal(stored[1].idea,idea);assert.equal(window.location.href,'builder.html?from=welcome#vision-first');}
}
console.log('Three secondary vision handoff scenarios passed');
