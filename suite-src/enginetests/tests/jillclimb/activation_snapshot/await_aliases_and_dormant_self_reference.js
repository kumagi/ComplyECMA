/*---
description: jillclimb activation_snapshot::await_aliases_and_dormant_self_reference
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", gate = Promise.withResolvers();
const self = (async () => {
  await 0;
  await self;
  log += "x";
})();
const first = (async n => {
  log += "a";
  return n + await gate.promise;
})(3);
const second = (async () => {
  try {
    return await gate.promise;
  } finally {
    log += "b";
  }
})();
first.then(n => log += n);
second.then(n => log += n);
checkEval(log === "a", "true");


;__ce.end(undefined);
