/*---
description: jillclimb typed_transform::disappearing_elements_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var a = new BigInt64Array([7n, 8n]), target = new BigInt64Array(2), o = {};\na.constructor = o;\no[Symbol.species] = function(n) {\n  return target;\n};\ntry {\n  a.filter(function(x, i) {\n    if (!i) a.buffer.transfer();\n    return true;\n  });\n  false;\n} catch (e) {\n  e instanceof TypeError && target[0] === 7n && target[1] === 0n;\n}\n"), "true");

;__ce.end(undefined);
