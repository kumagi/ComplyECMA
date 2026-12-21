/*---
description: v8 mjsunit/regress-416179216.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function foo(a) {
  return a + 42;
}

for (let i = 0; i < 1e3; ++i) {
  for (let j = -50; j < 50; ++j) {
    let x = foo(2147483647 + j);
    if (x !== 2147483689 + j) throw "Error";
  }
}

;__ce.end(undefined);
