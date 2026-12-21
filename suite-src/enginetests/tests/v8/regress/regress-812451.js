/*---
description: v8 mjsunit/regress/regress-812451.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --expose-gc

var x = [];
function foo(x, p) {
  x[p] = 5.3;
}
foo(x, 1);
foo(x, 2);
foo(x, -1);
gc();

;__ce.end(undefined);
