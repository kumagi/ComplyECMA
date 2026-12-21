/*---
description: v8 mjsunit/spread-large-string.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Test that spread can create arrays in large object space.

const n = 130000;

{
  let x = new Array(n);
  for (let i = 0; i < n; ++i) x[i] = i;
  let a = [...String(x)];
}

;__ce.end(undefined);
