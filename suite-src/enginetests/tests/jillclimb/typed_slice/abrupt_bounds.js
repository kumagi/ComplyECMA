/*---
description: jillclimb typed_slice::abrupt_bounds
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const a = new Uint16Array(2);
const proxy = new Proxy(a, {});
Object.defineProperty(a, "constructor", {
  get() {
    log += "C";
    throw 99;
  },
});
const start = {
  valueOf() {
    log += "A";
    return 0n;
  },
};
const end = {
  valueOf() {
    log += "B";
    return Symbol();
  },
};
const read = Uint16Array.prototype.slice;
function attempt(receiver, first, last) {
  try {
    read.call(receiver, first, last);
  } catch (e) {
    if (!(e instanceof TypeError)) throw e;
    log += "T";
  }
}
attempt(null, start, end);
attempt(proxy, start, end);
attempt(a, start, end);
attempt(a, 0, end);
a.buffer.transfer();
attempt(a, start, end);
checkEval(log === "TTATBTT", "true");


;__ce.end(undefined);
