/*---
description: v8 mjsunit/regress/regress-1123379.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2020 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//
// Flags: --noanalyze-environment-liveness --interrupt-budget=1000

for (let __v_1 = 0; __v_1 < 5000; __v_1++) {
  try {
    [].reduce(function () {});
  } catch (__v_2) {}
}

__v_5 = {
  get: function () {
  }
};

;__ce.end(undefined);
