/*---
description: v8 mjsunit/regress/regress-crbug-488426618.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var t1 = { f1: 0 };
var t2 = { f2: 0 };

var z = {
  x: {
    x: -2147483648,
    y: {
      x: {},
      z1: {
        x: 116,
        y: 1
      }
    }
  },
  z2: 0
};

;__ce.end(undefined);
