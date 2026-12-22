/*---
description: jillclimb vm_reference::reference::global_accessors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = 0, result = 0;
Object.defineProperty(globalThis, "item", {
  get() {
    log = log * 10 + 1;
    return this === globalThis ? 10 : 0;
  },
  set(x) {
    log = log * 10 + 3;
    result = this === globalThis ? x : 0;
    return 99;
  },
});
let value = item += (log = log * 10 + 2, 7);
let read = item;
checkEval(log === 1231 && result === 17 && value === 17 && read === 10, "true");


;__ce.end(undefined);
