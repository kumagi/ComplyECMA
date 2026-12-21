/*---
description: lumen tests::json_stringify_replacer
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify({a:1,b:2,c:3}, ['c','a'])
;
checkEval(JSON.stringify({a:1,b:2}, []), "{}");
checkEval(JSON.stringify({a:1,b:2}, (k,v)=>typeof v==='number'?v*10:v), "{\"a\":10,\"b\":20}");

;__ce.end(undefined);
