/*---
description: v8 mjsunit/regress/regress-crbug-652186-local.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation
// Flags: --invocation-count-for-turbofan=1

function f() {
  var x = 1;
  return eval("eval('var x = 2'); x;");
}
f();
f();

;__ce.end(undefined);
