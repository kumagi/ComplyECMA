/*---
description: jillclimb string_builtin::public::locale_case_failures
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var caught = 0;
var marker = {};
var bad = {
  toString: function() {
    throw marker;
  },
};
try {
  "i".toLocaleUpperCase(["tr", bad]);
} catch (e) {
  if (e === marker) caught++;
}
try {
  "i".toLocaleUpperCase(["tr", "tr--TR", bad]);
} catch (e) {
  if (e instanceof RangeError) caught++;
}
try {
  "i".toLocaleLowerCase([undefined, bad]);
} catch (e) {
  if (e instanceof TypeError) caught++;
}
try {
  String.prototype.toLocaleLowerCase.call(Symbol("s"), [bad]);
} catch (e) {
  if (e instanceof TypeError) caught++;
}
checkEval(caught === 4 && "i".toUpperCase([bad]) === "I", "true");


;__ce.end(undefined);
