/*---
description: v8 mjsunit/regress/regress-crbug-336852492.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation

class C {};
let o = {};
o.__defineSetter__("foo", C);

function f(o) {
  try {
    o.foo = 44;
  } catch (e) {
  }
}

f(o);
f(o);

;__ce.end(undefined);
