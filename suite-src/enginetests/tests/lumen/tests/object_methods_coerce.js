/*---
description: lumen tests::object_methods_coerce
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.keys('ab').join(',')
;
checkEval(Object.values('ab').join(','), "a,b");
checkEval(Object.entries('ab').length, "2");
checkEval(Object.getOwnPropertyNames('ab').join(','), "0,1,length");
checkEval(Object.keys(5).length, "0");
checkEval(Object.keys({a:1,b:2}).join(','), "a,b");

;__ce.end(undefined);
