/*---
description: brimstone regression/000006.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

// Throw error on the second call to toPrimitive
let i = 0;
let threw = false

const object = ({ [Symbol.toPrimitive]() {
  if (i++ == 1) {
    threw = true
    throw new Error();
  } else {
    return 2;
  }
} });

try {
  1 >> object;
  1 >> object;

  assert(false);
} catch {
  assert(threw);
}