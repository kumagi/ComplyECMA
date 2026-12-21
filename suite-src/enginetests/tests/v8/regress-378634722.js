/*---
description: v8 mjsunit/regress-378634722.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let val = 42; // Slot is constant.
function foo(v) { val = v; }
foo(4.2); // Slot is mutable heap number.
foo(0.0); // Set slot to 0.
foo(-0.0); // Set slot to -0.
assertEquals(-0.0, val);

;__ce.end(undefined);
