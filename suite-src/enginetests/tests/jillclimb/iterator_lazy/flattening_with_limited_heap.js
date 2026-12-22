/*---
description: jillclimb iterator_lazy::flattening_with_limited_heap
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((() => {
  let calls = 0;
  const entries = 2300;
  const it = new Array(entries).values().flatMap(() => {
    ++calls;
    return [];
  });
  return it.next().done && it.next().done && calls === entries;
})(), "true");


;__ce.end(undefined);
