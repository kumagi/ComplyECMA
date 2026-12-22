/*---
description: jillclimb stack::array_from_async
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// The indexed path must finish an empty input and reach the first await.
checkEval((() => {
  let reads = 0;
  const empty = Array.fromAsync({});
  const first = Array.fromAsync({
    length: 1,
    get 0() {
      ++reads;
      return 42;
    },
  });
  return empty instanceof Promise && first instanceof Promise && reads === 1;
})(), "true");


;__ce.end(undefined);
