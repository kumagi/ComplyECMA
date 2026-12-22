/*---
description: jillclimb string_coercions::markup::abrupt_conversion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function() {
  let log = "";
  const marker = {};
  const bad = {
    toString() {
      log += "!";
      throw marker;
    },
  };
  const receiver = {
    toString() {
      log += "R";
      return 18446744073709551617n;
    },
  };
  const attr = {
    toString() {
      log += "A";
      return -0;
    },
  };
  function attempt(x, y) {
    try {
      return String.prototype.fontsize.call(x, y);
    } catch (e) {
      log += e === marker ? "M" : e instanceof TypeError ? "T" : "?";
    }
  }
  attempt(null, bad);
  attempt(undefined, bad);
  attempt(Symbol(), bad);
  attempt(bad, attr);
  attempt(receiver, bad);
  attempt(receiver, Symbol());
  const result = attempt(receiver, attr);
  return log + result;
})(), "TTT!MR!MRTRA<font size=\"0\">18446744073709551617</font>");


;__ce.end(undefined);
