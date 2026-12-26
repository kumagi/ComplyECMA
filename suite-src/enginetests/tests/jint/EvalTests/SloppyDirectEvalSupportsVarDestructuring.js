/*---
description: jint EvalTests::SloppyDirectEvalSupportsVarDestructuring
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("try {\n    eval('var { first: f, last: l } = { first: \"Jane\", last: \"Doe\" }');\n    f + \" \" + l;\n} catch (error) {\n    \"caught\";\n}"), "Jane Doe");

;__ce.end(undefined);
