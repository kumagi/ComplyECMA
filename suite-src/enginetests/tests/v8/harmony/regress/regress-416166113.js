/*---
description: v8 mjsunit/harmony/regress/regress-416166113.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --stress-scavenger-conservative-object-pinning-random

for (let i = 0; i < 25; i++) {
  for (let j = 0; j < 5; j++) {
    new Float64Array(2418);
    const array = new Uint8Array(i);
    array.toBase64();
  }
}

;__ce.end(undefined);
