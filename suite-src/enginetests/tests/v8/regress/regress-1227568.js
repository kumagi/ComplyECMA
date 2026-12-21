/*---
description: v8 mjsunit/regress/regress-1227568.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --allow-natives-syntax --no-analyze-environment-liveness
// Flags: --interrupt-budget=100

var val = {};
try {
  arr = [{}, [], {}];
  for (var i in arr) {
    for (var val = 0; val < 100; val++) {
    }
  }
} catch(e) { "Caught: " + e; }

;__ce.end(undefined);
