/*---
description: jillclimb regexp::replace_script::reused_object
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0, trace = "", index = 1;
const result = {
  get 0() {
    trace += "W";
    return "x";
  },
  get length() {
    trace += "L";
    return 2;
  },
  get 1() {
    trace += "C";
    return calls;
  },
  get groups() {
    trace += "G";
    return null;
  },
  get index() {
    trace += "I";
    return index;
  },
};
const re = new RegExp("x", "g");
re.exec = function(s) {
  trace += "E";
  calls++;
  return calls === 3 ? null : result;
};
let good = true;
const out = "abc".replace(re, function(word, cap, i, s, groups) {
  trace += "F";
  good = good && cap === "3" && word === "x"
    && i === index && s === "abc" && groups === null;
  index = 0;
  return {
    toString() {
      trace += "T";
      return i;
    },
  };
});
checkEval(good && out === "a1c" && trace === "EWEWELWICGFTLWICGFT", "true");


;__ce.end(undefined);
