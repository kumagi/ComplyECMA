/*---
description: v8 mjsunit/regress/regress-328486144.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --assert-types

const v0 = [];
for (let v1 = 0; v1 < 25; v1++) {
    v0[v1] = [];
}
function f3() {
    const v8 = Object("A");
    o = v8;
}
v0.sort(f3);

;__ce.end(undefined);
