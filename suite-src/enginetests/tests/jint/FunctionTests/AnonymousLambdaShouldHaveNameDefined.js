/*---
description: jint FunctionTests::AnonymousLambdaShouldHaveNameDefined
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((()=>{}).hasOwnProperty('name'), "true");

;__ce.end(undefined);
