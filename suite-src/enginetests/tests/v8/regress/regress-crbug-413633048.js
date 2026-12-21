/*---
description: v8 mjsunit/regress/regress-crbug-413633048.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --cache-property-key-string-adds --no-lazy-feedback-allocation

var counter = 0;
var val = {
  valueOf: function () {
    counter++;
    return "foo";
  }
};

var o = {a_foo:42};
assertEquals(42, o["a_" + val]);
assertEquals(1, counter);

;__ce.end(undefined);
