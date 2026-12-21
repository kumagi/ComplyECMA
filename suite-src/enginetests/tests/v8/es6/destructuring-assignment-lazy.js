/*---
description: v8 mjsunit/es6/destructuring-assignment-lazy.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function f() {
  var a, b;
  [ a, b ] = [1, 2];
  assertEquals(1, a);
  assertEquals(2, b);
}

f();

;__ce.end(undefined);
