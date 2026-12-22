/*---
description: jillclimb collection_builtin::embedding::nested_proxy_entries
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let count = 0;\nlet entry = new Proxy(\n  {},\n  {\n    get(t, k) {\n      if (k === \"0\") return \"x\";\n      count++;\n      try {\n        return count === 80 ? 1 : 1 + new Map([entry]).get(\"x\");\n      } catch (e) {\n        return 0;\n      }\n    },\n  },\n);\ntry {\n  new Map([entry]).get(\"x\");\n} catch (e) {\n  0;\n}\n"), "80");

;__ce.end(undefined);
