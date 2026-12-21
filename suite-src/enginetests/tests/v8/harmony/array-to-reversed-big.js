/*---
description: v8 mjsunit/harmony/array-to-reversed-big.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


(function TestBigPacked() {
  let a = [];
  for (let i = 0; i < 50000; i++) a.push(i);
  let r = a.toReversed();
  for (let i = 0; i < 50000; i++) {
    assertEquals(r[i], a.at(-(i+1)));
  }
})();

;__ce.end(undefined);
