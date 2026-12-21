/*---
description: v8 mjsunit/regress/regress-crbug-774860.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --expose-gc --verify-heap

(function () {
  class F extends Function {}
  let f = new F("'use strict';");
  // Create enough objects to complete slack tracking.
  for (let i = 0; i < 20; i++) {
    new F();
  }
  gc();
})();

;__ce.end(undefined);
