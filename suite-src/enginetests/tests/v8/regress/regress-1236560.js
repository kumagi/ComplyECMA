/*---
description: v8 mjsunit/regress/regress-1236560.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let obj = {};
let arr = new Uint8Array(3);
function __f_0() {
        arr[2] = obj;
}
obj.toString = __f_0;
assertThrows(() => obj.toString(), RangeError);

;__ce.end(undefined);
