/*---
description: jint GlobalPrototypeBindingTests::TheMutableBindingMarkerDoesNotChangeHowAShadowedGlobalBehaves
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.setPrototypeOf(globalThis, { w: 1 }); w = 5;
;
checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(globalThis, 'w')), "{\"value\":5,\"writable\":true,\"enumerable\":true,\"configurable\":true}");
Object.defineProperty(globalThis, 'w', { writable: false });
;
w = 9;
;
checkEval(w, "5");
checkEval((function () { 'use strict'; try { w = 9; return 'no error'; } catch (e) { return e instanceof TypeError ? 'TypeError' : 'other'; } })(), "TypeError");
Object.defineProperty(globalThis, 'w', { get: function () { return 'got'; }, set: function (v) { globalThis.observed = v; } });
;
checkEval(w, "got");
w = 11;
;
checkEval(observed, "11");
checkEval(delete w, "true");
checkEval(globalThis.hasOwnProperty('w'), "false");
checkEval(w, "1");

;__ce.end(undefined);
