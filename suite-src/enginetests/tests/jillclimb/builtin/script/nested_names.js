/*---
description: jillclimb builtin::script::nested_names
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const names = new Intl.DisplayNames(\"en\", { type: \"region\" });\nconst compare = new Intl.Collator(\"en\").compare;\nlet calls = 0;\nfunction name(n) {\n  return names.of({\n    toString() {\n      calls += 1;\n      if (\n        n > 0 && compare({\n          toString() {\n            return name(n - 1);\n          },\n        }, \"Canada\")\n      )\n        throw 1;\n      return \"CA\";\n    },\n  });\n}\ntry {\n  name(40) === \"Canada\" && calls === 41;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
