/*---
description: v8 mjsunit/regress/regress-1236303.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var __v_16 = {};
__f_27();
function __f_27() {
  var __v_15 = Symbol();
  __v_16[__v_15] = "abc";
  for (var __v_1 = 0; __v_1 < 100000; __v_1++) {
  }
}
__f_27();

;__ce.end(undefined);
