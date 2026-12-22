/*---
description: jillclimb compatibility::corpus::iterator_limits
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Only the finite take has yielded. Keep its remaining count and leave the
// downstream map, filter and unlimited take at their first step.
const prefix = [4, 5, 6, 7].values().take(3);
const first = prefix.next();
const calls = [];
const selected = prefix.map((v, i) => {
    calls.push(v);
    return 10 * v + i;
}).filter((v, i) => i !== 0).take(Infinity);
checkEval(first.value === 4 && !first.done && calls.length === 0, "true");


;__ce.end(undefined);
