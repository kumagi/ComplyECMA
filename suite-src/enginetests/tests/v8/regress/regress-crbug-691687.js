/*---
description: v8 mjsunit/regress/regress-crbug-691687.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//
// Flags: --no-lazy-feedback-allocation --no-lazy --turbo-filter=whatever
// Flags: --invocation-count-for-turbofan=1

function g() { eval() }
with ({}) { }
f = ({x}) => x;
assertEquals(42, f({x: 42}));
assertEquals(42, f({x: 42}));

;__ce.end(undefined);
