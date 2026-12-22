/*---
description: jillclimb compatibility::corpus::mapped_gaps
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Captured parameter bindings keep two deleted indices on each side of a live argument.
function capture(a, b, c, d, e) {
    return {args: arguments, read: () => [a, b, c, d, e]};
}
const saved = capture(1, 2, 3, 4, 5);
checkEval(delete saved.args[0] && delete saved.args[1] &&
    delete saved.args[3] && delete saved.args[4], "true");


;__ce.end(undefined);
