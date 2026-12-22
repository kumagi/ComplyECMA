/*---
description: jillclimb iterator_lazy::snapshots
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = [5, 8, 9].values().drop(1).take(2).filter(x => x).map((x, i) =>
  x + i
);
const h = a.flatMap((x, i) => [x, i]), alias = h;
const idle = Iterator.prototype.take.call({}, 0);
const finished = [].values().map(x => x);
checkEval(h.next().value === 8 && finished.next().done, "true");


;__ce.end(undefined);
