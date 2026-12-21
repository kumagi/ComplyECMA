/*---
description: lumen tests::catch_param_lexical_redecl
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try{throw 1}catch(e){ var e = 2; } 'ok'
;
try{throw 1}catch(e){ let f = 2; } checkEval('ok', "ok");

;__ce.end(undefined);
