/*---
description: v8 mjsunit/regress/regress-crbug-1259902.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation
// Flags: --invocation-count-for-turbofan=1

Object.prototype[1] = 153;
Object.freeze(Object.prototype);
class B {
  [1] = 7;
}
let b = new B();
b = new B();

;__ce.end(undefined);
