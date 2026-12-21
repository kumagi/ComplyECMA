/*---
description: v8 mjsunit/regress/regress-crbug-1000094.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --enable-lazy-source-positions --stress-lazy-source-positions

var f = (( {a: b} = {
    a() {
      return b;
    }
}) => b)()();

// b should get assigned to the inner function a, which then ends up returning
// itself.
assertEquals(f, f());

;__ce.end(undefined);
