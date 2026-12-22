/*---
description: jillclimb typed_transform::failed_callbacks_or_construction_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var a = new Uint32Array([1, 2, 3]), o = {};\na.constructor = o;\no[Symbol.species] = function(n) {\n  return a;\n};\ntry {\n  a.map(function(x, i) {\n    if (i === 1) throw 4;\n    return 8;\n  });\n  false;\n} catch (e) {\n  e === 4 && a[0] === 8 && a[1] === 2;\n}\n"), "true");

;__ce.end(undefined);
