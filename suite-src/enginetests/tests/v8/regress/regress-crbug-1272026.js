/*---
description: v8 mjsunit/regress/regress-crbug-1272026.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let calledReturn = false;
Object.prototype.return = function () {
  calledReturn = true;
};
try {
  Object.fromEntries([0]);
} catch(e) {}
assertEquals(true, calledReturn);

;__ce.end(undefined);
