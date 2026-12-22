/*---
description: jillclimb stack::regexp_split_limit
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// The split limit is converted exactly once before a zero limit skips scanning.
let calls = 0;
const parts = "abc".split(/b/, {
  valueOf() {
    calls++;
    return 0;
  },
});
checkEval(parts.length === 0 && calls === 1, "true");


;__ce.end(undefined);
