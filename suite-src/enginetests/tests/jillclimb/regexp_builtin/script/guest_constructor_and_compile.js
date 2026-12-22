/*---
description: jillclimb regexp_builtin::script::guest_constructor_and_compile
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let order = "";
const pattern = {};
Object.defineProperty(pattern, Symbol.match, {
  get: function() {
    order += "M";
    return true;
  },
});
Object.defineProperty(pattern, "source", {
  get: function() {
    order += "S";
    return {
      toString: function() {
        order += "s";
        return "x";
      },
    };
  },
});
Object.defineProperty(pattern, "flags", {
  get: function() {
    order += "F";
    return {
      toString: function() {
        order += "f";
        return "i";
      },
    };
  },
});
const re = new RegExp(pattern);
const old = re.test("X");
re.compile({
  toString: function() {
    order += "c";
    return "y";
  },
});
checkEval(order === "MSFsfc" && old && re.test("y") && !re.test("X"), "true");


;__ce.end(undefined);
