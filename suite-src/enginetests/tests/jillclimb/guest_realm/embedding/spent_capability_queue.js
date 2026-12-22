/*---
description: jillclimb guest_realm::embedding::spent_capability_queue
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var observed = false;
(() => {
  let pair;
  new Promise((resolve, reject) => {
    pair = [resolve, reject];
    resolve();
  });
  const source = Promise.resolve();
  source.constructor = {
    [Symbol.species]: class {
      constructor(executor) {
        executor(pair[0], pair[1]);
      }
    },
  };
  source.then(() => {
    observed = true;
  });
})();
checkEval(!observed, "true");


;__ce.end(undefined);
