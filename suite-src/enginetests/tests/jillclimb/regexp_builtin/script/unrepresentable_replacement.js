/*---
description: jillclimb regexp_builtin::script::unrepresentable_replacement
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const text = "a".repeat(65536), template = "$&".repeat(65536);
const native = /(a+)/g, custom = /(a+)/g;
custom.exec = function(s) {
  return RegExp.prototype.exec.call(this, s);
};
function tooLong(search) {
  try {
    text.replace(search, template);
  } catch (error) {
    return error instanceof RangeError;
  }
  return false;
}
native.lastIndex = 7;
checkEval(tooLong(native) && native.lastIndex === 0 && RegExp.$1 === text
  && tooLong(custom) && custom.lastIndex === 0
  && tooLong(text) && "a".replace(/a/, "$&$&") === "aa", "true");


;__ce.end(undefined);
