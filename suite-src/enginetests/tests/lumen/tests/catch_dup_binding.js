/*---
description: lumen tests::catch_dup_binding
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try{throw [1,2]}catch([a,b]){} 'ok'
;
try{throw 5}catch(e){} checkEval('ok', "ok");

;__ce.end(undefined);
