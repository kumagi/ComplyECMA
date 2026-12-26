/*---
description: jint CallArgumentAbruptCompletionTests::WarmRegisterCallDoesNotInvokeTheScriptFunctionAfterAnArgumentThrows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0;
function target(value) {
    calls++;
}
function invoke(value) {
    return target(decodeURIComponent(value));
}
invoke("first");
invoke("second");
let caught = "";
try {
    invoke("%");
} catch (error) {
    caught = error.name;
}
checkEval(caught + "|" + calls, "URIError|2");

;__ce.end(undefined);
