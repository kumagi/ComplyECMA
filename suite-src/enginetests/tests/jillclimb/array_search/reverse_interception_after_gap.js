/*---
description: jillclimb array_search::reverse_interception_after_gap
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const a = new Array(1000000), marker = {};\nlet trace = \"\";\nconst p = new Proxy(\n  {},\n  {\n    has(t, k) {\n      trace += k;\n      if (k === \"1\") throw marker;\n      return false;\n    },\n  },\n);\nObject.defineProperty(a, \"3\", {\n  get() {\n    trace += \"g\";\n    Object.setPrototypeOf(a, p);\n    return 0;\n  },\n});\ntry {\n  a.lastIndexOf(1);\n  false;\n} catch (e) {\n  e === marker && trace === \"g21\";\n}\n"), "true");

;__ce.end(undefined);
