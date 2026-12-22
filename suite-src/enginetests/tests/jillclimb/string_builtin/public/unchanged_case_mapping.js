/*---
description: jillclimb string_builtin::public::unchanged_case_mapping
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const text = "\uD800\u{1f331}ABC%2F";
let log = "";
const receiver = {
  toString() {
    log += "s";
    return text;
  },
};
const second = {
  toString() {
    log += "l";
    return "en";
  },
};
const upper = String.prototype.toLocaleUpperCase.call(receiver, ["lt", second]);
let caught = false;
try {
  text.toLocaleUpperCase(["lt", "en--US"]);
} catch (e) {
  caught = e instanceof RangeError;
}
checkEval(upper === text && log === "sl" && caught
  && "".toLowerCase() === ""
  && "ßi\u0307".toLocaleUpperCase("lt") === "SSI"
  && "ß".toUpperCase() === "SS"
  && String.prototype.toLowerCase.call(42) === "42", "true");


;__ce.end(undefined);
