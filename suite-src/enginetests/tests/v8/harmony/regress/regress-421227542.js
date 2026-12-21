/*---
description: v8 mjsunit/harmony/regress/regress-421227542.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function test() {
  try {
    const input = test.toLocaleString();
    Uint8Array.fromBase64(input);
  } catch (e) {
  }
}
new Int8Array(268435439);
test();

;__ce.end(undefined);
