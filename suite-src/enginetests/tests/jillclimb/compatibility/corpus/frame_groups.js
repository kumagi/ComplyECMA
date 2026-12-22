/*---
description: jillclimb compatibility::corpus::frame_groups
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Interleave two frames from this script with one from a separate program.
let trail = "";
function* local(label) {
    trail += label;
    return trail += yield label;
}
const first = local("a");
const middle = eval("(function* () { trail += 'b'; return trail += yield 'b'; })")();
const last = local("c");
checkEval(first.next().value === "a" && middle.next().value === "b" &&
    last.next().value === "c" && trail === "abc", "true");


;__ce.end(undefined);
