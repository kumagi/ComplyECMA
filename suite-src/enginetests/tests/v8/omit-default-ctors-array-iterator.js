/*---
description: v8 mjsunit/omit-default-ctors-array-iterator.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --omit-default-ctors

(function ArrayIteratorMonkeyPatched() {
  let iterationCount = 0;
  const oldIterator = Array.prototype[Symbol.iterator];
  Array.prototype[Symbol.iterator] =
      function () { ++iterationCount; return oldIterator.call(this); };

  class A {}
  class B extends A {}
  class C extends B {}

  assertEquals(0, iterationCount);

  new C();

  // C default ctor doing "...args" and B default ctor doing "...args"
  // do *not* use the iterator.
  assertEquals(0, iterationCount);

  Array.prototype[Symbol.iterator] = oldIterator;
})();

;__ce.end(undefined);
