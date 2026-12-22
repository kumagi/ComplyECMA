/*---
description: jillclimb enumerate::embedding::failed_traps
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let count = 0, pair = Proxy.revocable({}, {});
pair.revoke();
let bad = new Proxy(
  {},
  {
    ownKeys() {
      return ["a", "a"];
    },
  },
);
for (let proxy of [pair.proxy, bad]) {
  try {
    for (let key in proxy) throw 1;
  } catch (e) {
    if (e instanceof TypeError) count++;
  }
}
checkEval(count === 2, "true");


;__ce.end(undefined);
