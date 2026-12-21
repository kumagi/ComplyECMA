/*---
description: lumen tests::property_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.keys({2:'a',1:'b',x:'c',0:'d'}).join(',')
;
var o={b:1}; o.a=2; o[5]=3; o[1]=4; checkEval(Object.keys(o).join(','), "1,5,b,a");
var r=[]; for(var k in {x:1,2:2,1:3}) r.push(k); checkEval(r.join(','), "1,2,x");
checkEval(JSON.stringify({2:'a',1:'b',x:'c'}), "{\"1\":\"b\",\"2\":\"a\",\"x\":\"c\"}");
checkEval(Object.values({2:'a',10:'b',1:'c'}).join(','), "c,a,b");
checkEval(Object.keys({...{b:1,1:2,a:3}}).join(','), "1,b,a");
var o=Object.assign({},{c:1,1:2,a:3}); checkEval(Object.keys(o).join(','), "1,c,a");

;__ce.end(undefined);
