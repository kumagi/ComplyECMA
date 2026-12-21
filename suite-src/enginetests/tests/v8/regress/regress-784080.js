/*---
description: v8 mjsunit/regress/regress-784080.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
(function() {
  function f(a, b, a) {
    return Array.prototype.slice.call(arguments);
  }
  let result = f(456, 789, 111112);
  assertEquals(result[0], 456);
  assertEquals(result[1], 789);
  assertEquals(result[2], 111112);
  assertEquals(result.length, 3);
})();

(function() {
  function f(a, b, a) {
    return Array.prototype.slice.call(arguments);
  }
  let result = f(456, 789, 111112, 543, 654);
  assertEquals(result[0], 456);
  assertEquals(result[1], 789);
  assertEquals(result[2], 111112);
  assertEquals(result[3], 543);
  assertEquals(result[4], 654);
  assertEquals(result.length, 5);
})();

;__ce.end(undefined);
