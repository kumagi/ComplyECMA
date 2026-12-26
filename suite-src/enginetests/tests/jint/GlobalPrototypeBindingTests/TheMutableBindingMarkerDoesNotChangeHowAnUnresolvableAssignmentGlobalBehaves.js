/*---
description: jint GlobalPrototypeBindingTests::TheMutableBindingMarkerDoesNotChangeHowAnUnresolvableAssignmentGlobalBehaves
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
u = 5;
;
checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(globalThis, 'u')), "{\"value\":5,\"writable\":true,\"enumerable\":true,\"configurable\":true}");
Object.defineProperty(globalThis, 'u', { writable: false });
;
u = 9;
;
checkEval(u, "5");
checkEval((function () { 'use strict'; try { u = 9; return 'no error'; } catch (e) { return e instanceof TypeError ? 'TypeError' : 'other'; } })(), "TypeError");
Object.defineProperty(globalThis, 'u', { get: function () { return 'got'; }, set: function (v) { globalThis.observed = v; } });
;
checkEval(u, "got");
u = 11;
;
checkEval(observed, "11");
checkEval(delete u, "true");
checkEval(globalThis.hasOwnProperty('u'), "false");
checkEval(typeof u, "undefined");

;__ce.end(undefined);
