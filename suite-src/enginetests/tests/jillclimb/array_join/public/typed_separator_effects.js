/*---
description: jillclimb array_join::public::typed_separator_effects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var b = new ArrayBuffer(4, { maxByteLength: 8 }), a = new Uint8Array(b);\na.set([1, 2, 3, 4]);\nvar n = 0;\nvar first = a.join({\n  toString: function() {\n    b.resize(2);\n    a[1] = 7;\n    return \"-\";\n  },\n});\nvar sep = {\n  toString: function() {\n    n++;\n    b.transfer();\n    return \"*\";\n  },\n};\nvar second = a.join(sep);\ntry {\n  a.join(sep);\n  false;\n} catch (e) {\n  e instanceof TypeError && n === 1 && first === \"1-7--\" && second === \"*\";\n}\n"), "true");

;__ce.end(undefined);
