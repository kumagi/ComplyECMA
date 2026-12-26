/*---
description: brimstone regression/000016.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

function concatStringTooLarge() {
  const str = "a".repeat(2 ** 16);
  let sum = 0;
  for (let i = 0; i < 2 ** 16; i++) {
      sum += str;
  }
}

assert.throws(RangeError, concatStringTooLarge);

function repeatStringTooLarge() {
  ("a".repeat(2 ** 16)).repeat((2 ** 31));
}

assert.throws(RangeError, repeatStringTooLarge);