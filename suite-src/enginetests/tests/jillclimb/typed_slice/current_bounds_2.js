/*---
description: jillclimb typed_slice::current_bounds_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var a = new Uint8Array(2), o = {};\na.constructor = o;\no[Symbol.species] = function(n) {\n  a.buffer.transfer();\n  return new Int8Array(n);\n};\ntry {\n  a.slice();\n  false;\n} catch (e) {\n  e instanceof TypeError;\n}\n"), "true");

;__ce.end(undefined);
