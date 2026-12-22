/*---
description: jillclimb array_from_async::public::indexed_source_as_destination
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false, trace = "", s = { 0: 7, length: 1 };
function C(n) {
  if (n !== 1) throw 1;
  trace += "C";
  return s;
}
Array.fromAsync.call(C, s, (v, k) => {
  if (v !== 7 || k !== 0) throw 2;
  trace += "M";
  s.length = 0;
  return s;
}).then(v => {
  ok = v === s && s[0] === s && s.length === 1 && trace === "CM";
});
checkEval(!ok && trace === "C", "true");


;__ce.end(undefined);
