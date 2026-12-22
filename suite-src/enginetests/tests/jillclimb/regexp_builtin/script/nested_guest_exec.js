/*---
description: jillclimb regexp_builtin::script::nested_guest_exec
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const re = new RegExp("7");
let remaining = 48;
re.exec = function(s) {
  if (remaining === 0) return RegExp.prototype.exec.call(re, s);
  remaining -= 1;
  if (re.test(s)) return {};
  return null;
};
let hit = false;
try {
  hit = re.test(7);
} catch (e) {
  hit = false;
}
checkEval(hit && remaining === 0, "true");


;__ce.end(undefined);
