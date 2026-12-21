/*---
description: v8 mjsunit/es6/classes-super.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [onlyStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

"use strict";

class Test {
  m() {
    super.length = 10;
  }
}

var array = [];
Test.prototype.m.call(array);
assertEquals(10, array.length);

;__ce.end(undefined);
