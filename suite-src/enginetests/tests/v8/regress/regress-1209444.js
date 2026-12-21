/*---
description: v8 mjsunit/regress/regress-1209444.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var __v_1 = Array();
Object.freeze(__v_1);
for (__v_0 = -21; __v_0 < 12800; ++__v_0) {
    __v_1[0] += __v_1[-32];
}

;__ce.end(undefined);
