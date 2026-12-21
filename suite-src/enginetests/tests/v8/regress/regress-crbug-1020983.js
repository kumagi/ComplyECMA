/*---
description: v8 mjsunit/regress/regress-crbug-1020983.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --always-osr

function opt() {
    for (let i = 0; i < 5000; i++) {
        try {
                    try {
                        throw 1
                    } finally {
                        E
                    }
        } catch {}
    }
eval()
}
    opt()

;__ce.end(undefined);
