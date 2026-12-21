/*---
description: v8 mjsunit/regress/regress-crbug-508470463.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --expose-gc --verify-heap --track-array-buffer-views

const ab = new ArrayBuffer();
new Uint8Array(ab);
const byteLength = {
  valueOf() {
    gc();
    ab.transfer();
  }
};
try {
  new DataView(ab, 0, byteLength);
} catch (e) {}

;__ce.end(undefined);
