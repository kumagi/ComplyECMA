/*---
description: v8 mjsunit/regress/regress-527985810.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --expose-gc --trace-evacuation --stress-compaction

let a = [];
for (let i = 0; i < 10000; i++) {
  a.push(new Array(10));
}
gc();
gc();

;__ce.end(undefined);
