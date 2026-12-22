/*---
description: jillclimb array_join::public::locale_result_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const text = {
  toString() {
    log += "s";
    return this;
  },
  valueOf() {
    log += "v";
    return 13;
  },
};
const item = {
  toLocaleString() {
    log += "l";
    return text;
  },
};
const obj = {
  length: 2,
  get 0() {
    log += "a";
    return item;
  },
  get 1() {
    log += "b";
    return null;
  },
};
checkEval(Array.prototype.toLocaleString.call(obj) === "13," && log === "alsvb", "true");


;__ce.end(undefined);
