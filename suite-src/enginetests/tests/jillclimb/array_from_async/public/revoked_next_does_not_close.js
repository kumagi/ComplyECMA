/*---
description: jillclimb array_from_async::public::revoked_next_does_not_close
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let ok = false, closed = false, n = 0;
const step = Proxy.revocable(() => ({ done: ++n > 1 }), {});
const src = {
  [Symbol.asyncIterator]() {
    return this;
  },
  next: step.proxy,
  return() {
    closed = true;
    return {};
  },
};
Array.fromAsync(src).catch(e => {
  ok = e instanceof TypeError && !closed;
});
step.revoke();
checkEval(!ok, "true");


;__ce.end(undefined);
