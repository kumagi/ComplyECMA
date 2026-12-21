/*---
description: v8 mjsunit/regress/regress-346414894.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var __v_0 = function () {};
__v_0.prototype = undefined;
__v_0.x = 23;
__v_0.prototype = new ArrayBuffer();
__v_0.x = 2147483649;
assertDoesNotThrow("__v_0.prototype.add = null");

;__ce.end(undefined);
