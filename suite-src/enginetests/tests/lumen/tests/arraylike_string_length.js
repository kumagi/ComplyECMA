/*---
description: lumen tests::arraylike_string_length
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r=0; Array.prototype.forEach.call({1:11,2:9,length:'2'},v=>{if(v>10)r=1}); r
;
checkEval(Array.prototype.indexOf.call({0:'a',1:'b',length:'2'},'b'), "1");
checkEval(Array.prototype.map.call({0:1,1:2,length:2},x=>x*2).join(','), "2,4");
checkEval(Array.prototype.join.call({0:'a',1:'b',length:{valueOf(){return 2}}},'-'), "a-b");
[1,2,3].forEach(()=>{}); checkEval('ok', "ok");
checkEval(Array.prototype.some.call({0:5,length:'1'},x=>x===5), "true");

;__ce.end(undefined);
