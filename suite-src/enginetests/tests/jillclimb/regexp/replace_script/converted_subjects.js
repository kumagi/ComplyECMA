/*---
description: jillclimb regexp::replace_script::converted_subjects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const re = /2/g;
let value = Symbol(), log = "";
const input = {
  [Symbol.toPrimitive](hint) {
    if (hint !== "string") throw 1;
    log += "S";
    return value;
  },
};
function replace(match, index, subject) {
  if (subject !== "232" || match !== "2") throw 2;
  log += index;
  return "X";
}
try {
  re.exec(input);
} catch (e) {
  if (e instanceof TypeError) log += "E";
}
try {
  re[Symbol.replace](input, replace);
} catch (e) {
  if (e instanceof TypeError) log += "R";
}
value = 232n;
checkEval(re.exec(input).input === "232" && re[Symbol.replace](input, replace) === "X3X"
  && log === "SESRSS02", "true");


;__ce.end(undefined);
