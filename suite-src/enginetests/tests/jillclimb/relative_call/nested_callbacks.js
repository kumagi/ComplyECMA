/*---
description: jillclimb relative_call::nested_callbacks
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const t = new Intl.RelativeTimeFormat(\"en\");\nlet count = 120;\nconst x = {\n  valueOf() {\n    if (--count) t.format(x, \"day\");\n    return 1;\n  },\n};\ntry {\n  t.format(x, \"day\") === \"in 1 day\" && count === 0;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
