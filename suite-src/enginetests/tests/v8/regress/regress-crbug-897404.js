/*---
description: v8 mjsunit/regress/regress-crbug-897404.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function TestError() {}

const a = new Array(2**16 - 1);

// Force early exit to avoid an unreasonably long test.
a[0] = {
  toString() { throw new TestError(); }
};

// Verify join throws test error and does not fail due to asserts (Negative
// length fixed array allocation).
assertThrows(() => a.join(), TestError);

;__ce.end(undefined);
