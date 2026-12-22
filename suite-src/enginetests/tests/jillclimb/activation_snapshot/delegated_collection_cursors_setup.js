/*---
description: jillclimb activation_snapshot::delegated_collection_cursors_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let key = {}, sym = Symbol(), log = "";
let m = new Map(),
  s = new Set([key, sym]),
  cursor = m.entries(),
  tail = s.values();
function* walk() {
  try {
    yield* cursor;
    yield* tail;
  } finally {
    log += "f";
  }
}
let it = walk(), links = new WeakMap([[it, cursor]]);
m.set(key, it);
m.set(1, null);
let first = it.next().value;
checkEval(first[0] === key && first[1] === it && log === "", "true");


;__ce.end(undefined);
