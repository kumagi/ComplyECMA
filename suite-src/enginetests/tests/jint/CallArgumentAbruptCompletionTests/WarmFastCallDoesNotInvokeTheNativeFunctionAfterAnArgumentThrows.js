/*---
description: jint CallArgumentAbruptCompletionTests::WarmFastCallDoesNotInvokeTheNativeFunctionAfterAnArgumentThrows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const values = [];
function append(value) {
    return values.push(decodeURIComponent(value));
}
append("first");
append("second");
let caught = "";
try {
    append("%");
} catch (error) {
    caught = error.name;
}
checkEval(caught + "|" + values.join(","), "URIError|first,second");

;__ce.end(undefined);
