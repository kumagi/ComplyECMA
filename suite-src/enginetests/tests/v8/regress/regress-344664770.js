/*---
description: v8 mjsunit/regress/regress-344664770.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function __f_4() {
    return arguments;
}

arr = [];
arr.length = 65526;

assertThrows(() => __f_4.bind(null,...arr),
             RangeError,
             "Too many arguments in function call (only 65525 allowed)");

;__ce.end(undefined);
