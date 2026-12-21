/*---
description: v8 mjsunit/regress/regress-563716534.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-concurrent-sparkplug --stack-size=100

const many_char_codes = new Array(11000).fill(48).join(",");
const loop_then_large_call = new Function(`
  for (let i = 0; i < 50; i++) {
    if (i === 49) return String.fromCharCode(${many_char_codes});
  }
`);

try {
  loop_then_large_call();
} catch (e) {
}

;__ce.end(undefined);
