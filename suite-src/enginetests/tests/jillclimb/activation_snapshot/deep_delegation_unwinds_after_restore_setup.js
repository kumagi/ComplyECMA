/*---
description: jillclimb activation_snapshot::deep_delegation_unwinds_after_restore_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const depth = 256;
let unwound = 0;
function* delegate(level) {
  try {
    if (level > 0) yield* delegate(level - 1);
    else yield outer;
  } finally {
    if (level !== unwound) throw "out of order";
    ++unwound;
  }
}
const outer = delegate(depth - 1), alias = outer.next().value;
checkEval(alias === outer && unwound === 0, "true");


;__ce.end(undefined);
