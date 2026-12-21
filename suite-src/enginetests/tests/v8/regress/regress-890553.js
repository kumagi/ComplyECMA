/*---
description: v8 mjsunit/regress/regress-890553.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [onlyStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

"use strict";
var s = "function __f_9(func, testName) {" +
  "var __v_0 = function __f_10(__v_14, __v_14) {" +
  "  return __v_16;" +
  "}; " +
"}"
assertThrows(function() { eval(s); });

;__ce.end(undefined);
