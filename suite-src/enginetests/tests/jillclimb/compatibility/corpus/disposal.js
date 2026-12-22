/*---
description: jillclimb compatibility::corpus::disposal
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Both ready and dormant reactions retain the source that owns disposal.
const dispose = (async function* () {})()[Symbol.asyncDispose];
const gate = Promise.withResolvers();
let fulfilled = false, rejected = false;
dispose.call({ return() { return Promise.resolve(9); } }).then(value => {
  fulfilled = value === undefined;
});
dispose.call({ return() { return gate.promise; } }).catch(error => {
  rejected = error === 42;
});
Promise.resolve().then(() => gate.reject(42));
checkEval(!fulfilled && !rejected, "true");


;__ce.end(undefined);
