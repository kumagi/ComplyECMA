/*---
description: v8 mjsunit/es6/hasinstance-symbol.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Verify that the hasInstance symbol is installed on function prototype.
// Test262 makes deeper tests.

(function TestHasInstance() {
  var a = Array();
  assertTrue(Array[Symbol.hasInstance](a));
  assertFalse(Function.prototype[Symbol.hasInstance].call());
})();

;__ce.end(undefined);
