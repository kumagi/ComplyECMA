/*---
description: jillclimb compatibility::corpus::mapped
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Only the last duplicate aliases its argument. The missing formal has no alias.
function capture(value, value, omitted) {
    return { args: arguments, read: () => value, missing: () => omitted };
}
const saved = capture(11, 40);
checkEval(saved.read() === 40 && saved.missing() === undefined, "true");


;__ce.end(undefined);
