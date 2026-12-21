/*---
description: lumen tests::array_from_fixes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Array.from([1,2,3]).join(',')
;
checkEval(Array.from('abc').join(','), "a,b,c");
checkEval(Array.from([1,2],x=>x*2).join(','), "2,4");
checkEval(Array.from([1],function(){return this.v},{v:9})[0], "9");
checkEval(Array.from({length:2,0:'a',1:'b'}).join(','), "a,b");
checkEval(Array.from.call(Object,[1,2]).length, "2");
checkEval(Array.from.call(Object,[1,2]).constructor===Object, "true");

;__ce.end(undefined);
