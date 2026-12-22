/*---
description: jillclimb regexp_builtin::script::derived_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var Original = RegExp;
const target = Object.bind(null);
const proto = Object.create(Original.prototype);
let trace = "";
Object.defineProperty(target, "prototype", {
  get: function() {
    trace += "P";
    return proto;
  },
});
const pattern = {
  get [Symbol.match]() {
    trace += "M";
    return true;
  },
  get source() {
    trace += "S";
    return {
      toString() {
        trace += "s";
        return "^ab$";
      },
    };
  },
  get flags() {
    trace += "F";
    return {
      toString() {
        trace += "f";
        return "ig";
      },
    };
  },
};
RegExp = null;
const clone = Reflect.construct(Original, [pattern], target);
const left = clone.test("AB");
const right = clone.test("AB");
let caught;
const marker = {};
clone.exec = function() {
  throw marker;
};
try {
  clone.test("ab");
} catch (err) {
  caught = err;
}
checkEval(trace === "MSFPsf" && caught === marker && left && !right
  && Object.getPrototypeOf(clone) === proto && clone.flags === "gi"
  && clone.lastIndex === 0, "true");


;__ce.end(undefined);
