/*---
description: jillclimb array_from::public::mapper_exceptions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n = 0,\n  marker = {},\n  iter = {\n    next() {\n      return { value: 1 };\n    },\n  };\nObject.defineProperty(iter, Symbol.iterator, {\n  get() {\n    n++;\n    return function() {\n      return this;\n    };\n  },\n});\nlet before = false;\ntry {\n  Array.from(iter, null);\n} catch (e) {\n  before = n === 0 && e instanceof TypeError;\n}\nfunction map() {\n  iter.return = function() {\n    n++;\n    throw 9;\n  };\n  throw marker;\n}\ntry {\n  Array.from(iter, map);\n  false;\n} catch (e) {\n  before && n === 2 && e === marker;\n}\n"), "true");

;__ce.end(undefined);
