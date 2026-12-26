/*---
description: njs promise_s09.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js, t262-compareArray.js]
flags: [noStrict]
---*/

let calls = [];

function NotPromise(executor) {
  assert.sameValue(Object.isExtensible(executor), true);
  executor(function() {calls.push('S')}, function() {calls.push('R')});
}

Promise.resolve.call(NotPromise);

assert.compareArray(calls, ['S']);
