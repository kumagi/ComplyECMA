/*---
description: jint CallArgumentAbruptCompletionTests::SpreadArgumentEvaluationStopsBeforeCallingTheNativeFunction
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const values = [];
let laterArguments = 0;
function invoke(value) {
    try {
        values.push(...[decodeURIComponent(value), laterArguments++]);
        return "unexpected";
    } catch (error) {
        return error.name;
    }
}
const error = invoke("%");
checkEval(error + "|" + laterArguments + "|" + values.length, "URIError|0|0");

;__ce.end(undefined);
