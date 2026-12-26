/*---
description: jint CallArgumentAbruptCompletionTests::NestedNativeCallPropagatesUriErrorToCatch
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("try {\n    JSON.parse(decodeURIComponent(\"74px 0px -25%\"));\n    \"unexpected\";\n} catch (error) {\n    error.name;\n}"), "URIError");

;__ce.end(undefined);
