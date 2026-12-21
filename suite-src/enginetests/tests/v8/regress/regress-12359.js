/*---
description: v8 mjsunit/regress/regress-12359.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation --assert-types --no-analyze-environment-liveness
// Flags: --invocation-count-for-turbofan=1

class C {
    get #a() { }
    getA() { return this.#a; }
}

new C().getA();
new C().getA();

;__ce.end(undefined);
