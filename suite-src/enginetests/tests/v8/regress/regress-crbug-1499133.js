/*---
description: v8 mjsunit/regress/regress-crbug-1499133.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function f0() {
    let v2 = 1;
    for (let i3 = v2; i3 >= v2 && i3 < 1e10; i3 += v2) {
        v2 = v2 && i3;
    }
}
f0();

;__ce.end(undefined);
