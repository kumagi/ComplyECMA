/*---
description: v8 mjsunit/regress/regress-crbug-1025468.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function f() {
  class H {
    ['h']() {}
  }
  let h = H.prototype.h;
  h[1024] = {};
  h["XXX"] = {};
  h[-1] = {};
}
f();
f();

;__ce.end(undefined);
