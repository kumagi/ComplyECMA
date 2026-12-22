/*---
description: jillclimb compatibility::shared::reused_name
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Both writes to total can use the same name constant and reference pair.
let total = 40;
const counter = (function* () {
    total += 1;
    return total += yield total;
})();
checkEval(counter.next().value === 41, "true");


;__ce.end(undefined);
