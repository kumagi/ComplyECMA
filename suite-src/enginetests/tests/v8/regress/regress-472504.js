/*---
description: v8 mjsunit/regress/regress-472504.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Should not crash in ASAN.
function shouldThrow() {
    shouldThrow(JSON.parse('{"0":1}'));
}
assertThrows("shouldThrow()", RangeError);

;__ce.end(undefined);
