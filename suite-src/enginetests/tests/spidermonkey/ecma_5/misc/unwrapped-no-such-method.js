/*---
description: sm ecma_5/misc/unwrapped-no-such-method.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// Our __noSuchMethod__ handling should only be called when |this| is an object.

var x = "";
// Reached from interpreter's JSOP_CALLPROP, and js::mjit::ic::CallProp.
try { x.i(); } catch (ex) { }

// Reached from interpreter's JSOP_CALLELEM, and js::mjit::stubs::CallElem.
try { x[x](); } catch (ex) { }

// Reached from js::mjit::stubs::CallProp:
try { true.i(); } catch(ex) { }

reportCompare(true,true);

;__ce.end(undefined);
