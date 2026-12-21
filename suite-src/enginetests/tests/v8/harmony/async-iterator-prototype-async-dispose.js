/*---
description: v8 mjsunit/harmony/async-iterator-prototype-async-dispose.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --js-explicit-resource-management

(async function testAsyncIteratorPrototypeAsyncDisposeArgCount() {
  async function* generator() {}
  const AsyncIteratorPrototype =
      Object.getPrototypeOf(Object.getPrototypeOf(generator.prototype));

  const iter = Object.create(AsyncIteratorPrototype);
  let returnCalled = false;
  let argumentCount = -1;

  iter.return = async function() {
    argumentCount = arguments.length;
    returnCalled = true;
    return { done: true };
  };

  await iter[Symbol.asyncDispose]();
  assertTrue(returnCalled);
  assertEquals(0, argumentCount);
})();

;__ce.end(undefined, $DONE);
