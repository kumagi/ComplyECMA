/*---
description: v8 mjsunit/regress/regress-408240561.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const obj = {
    [Symbol.replace]() {},
    a: '\u{D83D}\u{DE0A}'
};
const arr = [obj, obj];
assertEquals('[{"a":"😊"},{"a":"😊"}]', JSON.stringify(arr));

;__ce.end(undefined);
