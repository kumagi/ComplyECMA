/*---
description: v8 mjsunit/regress/regress-crbug-451013.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertThrows(function testDeepArrayLiteral() {
  testDeepArrayLiteral([], [], [[]]);
}, RangeError);

assertThrows(function testDeepObjectLiteral() {
  testDeepObjectLiteral({}, {}, {x:[[]]});
}, RangeError);

;__ce.end(undefined);
