/*---
description: jillclimb compatibility::corpus::legacy
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Numeric input is stored inline. Replacing RegExp.input must keep the
// captures and offsets into the original subject, not the override.
function captures() {
    return RegExp.leftContext + ":" + RegExp.$1 + RegExp.$2 + ":" + RegExp.rightContext;
}
const matched = /(4)(2)/.test(1423);
RegExp.input = "override";
checkEval(matched && captures() === "1:42:3", "true");


;__ce.end(undefined);
