/*---
description: jint PlainAssignmentTests::AnUndeclaredTargetOfAnAnonymousFunctionIsLookedUpOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
with (new Proxy({}, { has(target, key) { log.push(key); return false; } })) { f = () => {}; }
checkEval(f.name + '|' + log.join(), "f|f");

;__ce.end(undefined);
