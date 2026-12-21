/*---
description: v8 mjsunit/regress/regress-crbug-1248704.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let evil = {
  valueOf: function () {
    array.length = 1;
  }
};
let array = [1, 2, 3];
let newArray = array.slice(evil);
assertEquals(3, newArray.length);

;__ce.end(undefined);
