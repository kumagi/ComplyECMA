/*---
description: v8 mjsunit/regress/regress-crbug-1507416.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

(function TestGrow() {
  let array = [0,1,2,3];
  function f(e) {
    array[4] = 42;
    return e;
  }
  assertEquals(array.flatMap(f), [0,1,2,3]);
})();

(function TestGrow2() {
  let array = [0,1];
  let depth = {
    valueOf() {
      array.push(2);
      array.push(3);
      return 10000;
    }
  };
  assertEquals(array.flat(depth), [0,1]);
  assertEquals(array, [0,1,2,3]);
})();

(function TestShrink() {
  let array = [0,1,2,3];
  function f(e) {
    array.length = 3;
    return e;
  }
  assertEquals(array.flatMap(f), [0,1,2]);
})();

;__ce.end(undefined);
