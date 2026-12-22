/*---
description: jillclimb array_builtin::public::rejected_slice_length
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const array = [7];\nconst result = {};\nlet rejected = false;\narray.constructor = {\n  [Symbol.species]: function() {\n    return new Proxy(result, {\n      set(t, key, n) {\n        rejected = key === \"length\" && n === 1 && t[0] === 7;\n        return false;\n      },\n    });\n  },\n};\ntry {\n  array.slice();\n  false;\n} catch (e) {\n  e instanceof TypeError && rejected && result[0] === 7\n    && !(\"length\" in result);\n}\n"), "true");

;__ce.end(undefined);
