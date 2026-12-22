/*---
description: jillclimb duration_format_builtin::nested_reads
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let depth = 128;\nconst f = new Intl.DurationFormat();\nconst d = Temporal.Duration.from(\"PT1S\");\nconst input = {\n  get seconds() {\n    if (depth > 0) {\n      depth--;\n      return f.format(input) === \"1 sec\" ? 1 : 0;\n    }\n    return d.toLocaleString(\"en\", { style: \"digital\" }) === \"0:00:01\" ? 1 : 0;\n  },\n};\ntry {\n  f.format(input) === \"1 sec\" && depth === 0;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
