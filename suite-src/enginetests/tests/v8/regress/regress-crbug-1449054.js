/*---
description: v8 mjsunit/regress/regress-crbug-1449054.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

class C1 {
    constructor(a3) {
        class C6 extends C1 {
            [this] = undefined;
            static 1 = a3;
            static {
               super.p();
            }
        }
    }
}
assertThrows(() => new C1(), TypeError);

;__ce.end(undefined);
