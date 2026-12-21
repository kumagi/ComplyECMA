/*---
description: v8 mjsunit/regress/regress-341972220.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

class __c_1 extends Function {
  constructor(...__v_23) {
    super(... __v_23);
  }
}
// Create obj which triggers normalization
var __v_19 = new __c_1("'use strict';");
// Set prototype to a r/o object
__v_19.__proto__ = [];

;__ce.end(undefined);
