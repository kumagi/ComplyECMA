/*---
description: jint GlobalPrototypeBindingTests::AssignmentToAnInheritedNameFollowsOrdinarySetSemantics
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.setPrototypeOf(globalThis, { set s(v) { this.observed = v; }, get s() { return 'live'; } });
;
s = 42;
;
checkEval(observed, "42");
checkEval(globalThis.hasOwnProperty('s'), "false");
checkEval(s, "live");
Object.setPrototypeOf(globalThis, { w: 1 });
;
(function () { 'use strict'; w = 5; })();
;
checkEval(globalThis.hasOwnProperty('w') && w === 5, "true");
var proto = Object.defineProperty({}, 'nw', { value: 1, writable: false }); Object.setPrototypeOf(globalThis, proto);
;
nw = 9;
;
checkEval(nw, "1");
checkEval(globalThis.hasOwnProperty('nw'), "false");
checkEval((function () { 'use strict'; try { nw = 9; return 'no error'; } catch (e) { return e instanceof TypeError ? 'TypeError' : 'other'; } })(), "TypeError");

;__ce.end(undefined);
