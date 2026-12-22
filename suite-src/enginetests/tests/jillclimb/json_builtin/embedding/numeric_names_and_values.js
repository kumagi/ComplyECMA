/*---
description: jillclimb json_builtin::embedding::numeric_names_and_values
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const box = new String("key");
box.toString = () => 0n;
const obj = { 0: -0, NaN: NaN, Infinity: Infinity };
const text = JSON.stringify(obj, [NaN, Infinity, box, -0]);
if (text !== "{\"NaN\":null,\"Infinity\":null,\"0\":0}") throw 1;
if (JSON.stringify(obj, []) !== "{}") throw 2;
box.toString = () => Symbol();
try {
  JSON.stringify(obj, [box]);
  throw 3;
} catch (e) {
  if (!(e instanceof TypeError)) throw 4;
}
checkEval(obj[0n] === 0 && NaN in obj && Infinity in obj, "true");


;__ce.end(undefined);
