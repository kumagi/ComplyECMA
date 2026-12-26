/*---
description: brimstone regression/000042.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

var log = [];
var iterable = {
  [Symbol.iterator]() {
    return {
      next() {
        log.push("next");
        return { done: false, value: 1 };
      },
      return() {
        log.push("return");
        return {};
      },
    };
  },
};

function throws() {
  throw new Error();
}

function f() {
  var a, b, o = {};
  [a, b] = [1];
  [o[throws()]] = iterable;
}

assert.throws(Error, f);
assert.sameValue(log.join(","), "return");
