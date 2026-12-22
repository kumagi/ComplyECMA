/*---
description: jillclimb array_join::public::intercepted_elements
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const e = {
  toString() {
    log += "e";
    data[2] = 3;
    return "a";
  },
};
const data = [e, , 0];
const p = new Proxy(data, {
  get(t, k, r) {
    if (r !== p) throw 1;
    log += k;
    return t[k];
  },
  has() {
    throw 2;
  },
});
Reflect.get = function() {
  throw 3;
};
const sep = {
  toString() {
    log += "b";
    data.length = 1;
    return "/";
  },
};
checkEval(Array.prototype.join.call(p, sep) === "a//3" && log === "lengthb0e12"
, "true");


;__ce.end(undefined);
