/*---
description: v8 mjsunit/harmony/regress/regress-crbug-1492700.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const v1 = Array.fromAsync;
function F2(a4) {
    this.toJSON = a4;
    JSON.stringify(this);
}
new F2(v1);

;__ce.end(undefined, $DONE);
