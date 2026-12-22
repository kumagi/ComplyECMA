/*---
description: jillclimb regexp::script::split_and_replace_positions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const inner = {
  flags: "",
  exec() {
    return { length: 2.5, index: -0, 0: "x", 1: "ok" };
  },
};
RegExp.prototype.exec = function() {
  this.lastIndex = Infinity;
  return {
    length: Infinity,
    get 1() {
      return RegExp.prototype[Symbol.replace].call(inner, "xy", "$1");
    },
    get 2() {
      throw "past limit";
    },
  };
};
const parts = /x/[Symbol.split]("x", 2);
checkEval(parts.length === 2 && parts[0] === "" && parts[1] === "oky", "true");


;__ce.end(undefined);
