/*---
description: jillclimb iterator_argument::revoked_callable
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const pair = Proxy.revocable(() => 1, {});
pair.revoke();
const empty = [].values().every(pair.proxy);
let started = false, closed = 0;
function* source() {
  try {
    started = true;
    yield 1;
  } finally {
    ++closed;
  }
}
const helper = source().map(pair.proxy);
const lazy = !started && closed === 0;
let threw = false;
try {
  helper.next();
} catch (error) {
  threw = error instanceof TypeError;
}
checkEval(empty && lazy && started && closed === 1 && threw, "true");


;__ce.end(undefined);
