/*---
description: jillclimb compatibility::shared::parameters
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// The host moves the call to inner before outer creates its arguments object.
let innerArgs, readInner, writeOuter;
function inner(x) {
    innerArgs = arguments;
    readInner = () => x;
}
function outer(x) {
    inner(41);
    writeOuter = value => x = value;
    return arguments;
}
const outerArgs = outer(42);
checkEval(innerArgs[0] === 41 && outerArgs[0] === 42, "true");


;__ce.end(undefined);
