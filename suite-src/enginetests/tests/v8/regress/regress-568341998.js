/*---
description: v8 mjsunit/regress/regress-568341998.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

for (let i = 0; i < 1600; i++) eval("({k" + i + ": 1})");
function g() {
  return 42;
}
let o = {zz: g()};
assertEquals(42, o.zz);

;__ce.end(undefined);
