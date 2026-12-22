/*---
description: jillclimb lower_iteration::iteration::overridden_nested_return
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
function iter(name) {
  let i = 0;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      return { value: ++i, done: i > 2 };
    },
    return() {
      log += name;
      return {};
    },
  };
}
function f() {
  outer: for (let x of iter("o")) {
    for (let y of iter("i")) {
      try {
        return x + y;
      } finally {
        log += "f";
        if (x === 1) continue outer;
      }
    }
  }
}
checkEval(f() === 3 && log === "fifio", "true");


;__ce.end(undefined);
