/*---
description: jillclimb regexp::replace_script::overlapping_template_rows
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let next = 0, reads = "";
const re = {
  flags: "g",
  global: true,
  exec() {
    if (next === 3) return null;
    const row = ++next;
    let first = true;
    const groups = {
      get x() {
        reads += row;
        if (first) {
          first = false;
          return undefined;
        }
        return {
          toString() {
            reads += "u";
            return undefined;
          },
        };
      },
    };
    return { 0: "X", 1: row, length: 3, index: [1, 0, 2][row - 1], groups };
  },
};
const text = RegExp.prototype[Symbol.replace].call(
  re,
  "abc",
  "$1[$<x>-$<x>-$2]$1",
);
checkEval(text === "a1[-undefined-]13[-undefined-]3" && reads === "11u22u33u", "true");


;__ce.end(undefined);
