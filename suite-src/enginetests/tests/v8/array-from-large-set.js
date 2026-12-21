/*---
description: v8 mjsunit/array-from-large-set.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const n = 130000;

{
  let x = new Set();
  for (let i = 0; i < n; ++i) x.add(i);
  let a = Array.from(x);
}

;__ce.end(undefined);
