/*---
description: v8 mjsunit/regress-401652934.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js, v8-regress-401652934-2.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --allow-natives-syntax --no-lazy-feedback-allocation

load("test/mjsunit/regress-401652934-2.js")

let testVar;
testVar = 0 * Math.PI;

checkTestVar();
checkTestVar();

;__ce.end(undefined);
