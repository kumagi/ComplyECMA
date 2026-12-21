/*---
description: v8 mjsunit/es6/math.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2014 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function testMathToString() {
  assertEquals('[object Math]', "" + Math);
  assertEquals("Math", Math[Symbol.toStringTag]);
  var desc = Object.getOwnPropertyDescriptor(Math, Symbol.toStringTag);
  assertTrue(desc.configurable);
  assertFalse(desc.writable);
  assertEquals("Math", desc.value);
  delete Math[Symbol.toStringTag];
  assertEquals('[object Object]', "" + Math);
}
testMathToString();

;__ce.end(undefined);
