/*---
description: v8 mjsunit/regress/regress-816317.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let a = new Float64Array(15);
Object.defineProperty(a, "length", {
  get: function () {
    return 6;
  }
});
delete a.__proto__.__proto__[Symbol.iterator];
Float64Array.from(a);

;__ce.end(undefined);
