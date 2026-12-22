/*---
description: jillclimb array_from_async::public::intercepted_async_factory
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false, log = "", raw = {};
var items = new Proxy(
  {},
  {
    get(t, k, r) {
      if (r !== items) throw 1;
      if (k === Symbol.asyncIterator) {
        log += "A";
        return null;
      }
      if (k === Symbol.iterator) {
        log += "I";
        return null;
      }
      if (k === "length") {
        log += "L";
        return 1;
      }
      if (k === "0") {
        log += "G";
        return Promise.resolve(42);
      }
      throw 2;
    },
  },
);
var dest = new Proxy(raw, {
  defineProperty(t, k, d) {
    if (k !== "0" || !d.writable) throw 3;
    log += "D";
    t[k] = d.value;
    return true;
  },
  set(t, k, v, r) {
    if (k !== "length" || r !== dest) throw 4;
    log += "S";
    t[k] = v;
    return true;
  },
  get(t, k, r) {
    if (k !== "then" || r !== dest) throw 5;
    log += "T";
    return undefined;
  },
});
function C(n) {
  if (n !== 1) throw 6;
  log += "C";
  return dest;
}
Array.fromAsync.call(C, items, v => {
  log += "M";
  return v + 1;
}).then(v => {
  ok = v === dest && raw[0] === 43 && raw.length === 1 && log === "AILCGMDST";
});
checkEval(log === "AILCG" && !ok, "true");


;__ce.end(undefined);
