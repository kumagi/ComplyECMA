/*---
description: jillclimb string_builtin::public::intercepted_pattern_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const token = {};
let log = "";
const subject = {
  toString() {
    log += "S";
    return "a";
  },
};
const needle = new Proxy(
  {},
  {
    get(t, key) {
      if (key !== Symbol.match) throw 1;
      log += "M";
      throw token;
    },
  },
);
try {
  String.prototype.includes.call(subject, needle);
  throw 2;
} catch (e) {
  if (e !== token) throw e;
}
const target = Object.defineProperty({}, Symbol.search, { value: null });
const bad = new Proxy(target, {
  get() {
    return function() {
      throw 3;
    };
  },
});
try {
  String.prototype.search.call(subject, bad);
  throw 4;
} catch (e) {
  if (!(e instanceof TypeError)) throw e;
}
checkEval(log === "SM", "true");


;__ce.end(undefined);
