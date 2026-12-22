/*---
description: jillclimb operand::hooks::instance_handler_and_hints
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
const key = {};
key[Symbol.toPrimitive] = function(hint) {
  trace += hint;
  return hint === "string" ? "x" : 7;
};
const target = {};
target[Symbol.hasInstance] = function(value) {
  return this === target && value === key && (value in { x: true });
};
checkEval((key instanceof target) && key + 1 === 8 && -key === -7
  && trace === "stringdefaultnumber", "true");


;__ce.end(undefined);
