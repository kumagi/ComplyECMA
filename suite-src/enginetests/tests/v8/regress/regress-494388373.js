/*---
description: v8 mjsunit/regress/regress-494388373.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//
// Flags: --allow-natives-syntax --single-threaded

for (let i = 0; i < 50000; i++) {
  const result = [0].map(() => undefined)[0];
  var other = result;
  const test = (result === SharedArrayBuffer);
  assertFalse(test);
}

;__ce.end(undefined);
