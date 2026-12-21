/*---
description: v8 mjsunit/harmony/base64-prototype-to-hex-fill-with-maximum-value.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

(function TestBase64PrototypeToHexWithFillMaximumInInputs() {
  for (let i = 0; i < 100; ++i) {
    assertEquals(new Uint8Array(i).fill(255).toHex(), 'ff'.repeat(i));
  }
})();

;__ce.end(undefined);
