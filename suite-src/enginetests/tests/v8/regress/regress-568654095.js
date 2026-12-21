/*---
description: v8 mjsunit/regress/regress-568654095.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --verify-heap

for (let i = 0; i < 5; i++) {
  const src = { maxByteLength: 1073741825 };
  const dst = { maxByteLength: 2754, ...src, maxByteLength: i };
  assertEquals(i, dst.maxByteLength);
}

;__ce.end(undefined);
