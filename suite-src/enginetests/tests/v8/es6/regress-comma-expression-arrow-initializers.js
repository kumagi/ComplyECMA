/*---
description: v8 mjsunit/es6/regress-comma-expression-arrow-initializers.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let b = 0;
([1], [b] = [42]);
assertEquals(42, b);

for (let i = ([1], [b] = [99]); false; ) {}
assertEquals(99, b);

assertThrows(
    () => eval("for (let i = ([{a = 42}.f()], [b] = [1]); false; ) {}"),
    SyntaxError,
    "Invalid shorthand property initializer");

;__ce.end(undefined);
