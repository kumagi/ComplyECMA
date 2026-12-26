/*---
description: jint ChainedMemberCallBaseTests::ANonCallableCalleeGetterIsReadOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 0, o = { get m() { n++; return 1; } };
var error;
try { o.m(); } catch (e) { error = e.constructor.name; }
checkEval(n + ':' + error, "1:TypeError");

;__ce.end(undefined);
