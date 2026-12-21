/*---
description: v8 mjsunit/regress/regress-486655252.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --stress-lazy-source-positions --stress-lazy

class C1 {
    static #valueOf(a3) {
        for (let i6 = (() => {
                C1.#valueOf("CST", C1, this);
                return 0;
            })();
            8;
            ) {
        }
    }
}

;__ce.end(undefined);
