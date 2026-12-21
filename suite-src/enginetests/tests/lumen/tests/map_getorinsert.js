/*---
description: lumen tests::map_getorinsert
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var m=new Map(); m.getOrInsert('a',1); m.get('a')
;
var m=new Map([['a',5]]); checkEval(m.getOrInsert('a',9), "5");
var m=new Map(); m.getOrInsertComputed('k',x=>x+'!'); checkEval(m.get('k'), "k!");
var m=new Map([['k',2]]); checkEval(m.getOrInsertComputed('k',()=>99), "2");
var m=new Map(); m.getOrInsert('a',1); m.getOrInsert('a',2); checkEval(m.get('a'), "1");
var m=new Map(); m.getOrInsert('x',7); checkEval(m.size, "1");

;__ce.end(undefined);
