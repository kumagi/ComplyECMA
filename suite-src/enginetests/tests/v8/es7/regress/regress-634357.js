/*---
description: v8 mjsunit/es7/regress/regress-634357.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --enable-slow-asserts

array = new Array({}, {}, {});
Object.defineProperty(array, 1, {
  get: function() {
    array.length = 0;
    array[0] = -2147483648;
  }
});
result = array.includes(new Array());

;__ce.end(undefined);
