/*---
description: v8 mjsunit/regress/regress-crbug-930948-base.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --verify-heap --allow-natives-syntax

function foo() {
  return [undefined].map(Math.asin);
}
foo();

;__ce.end(undefined);
