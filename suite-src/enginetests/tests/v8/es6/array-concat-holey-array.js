/*---
description: v8 mjsunit/es6/array-concat-holey-array.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [onlyStrict]
---*/
// Copyright 2014 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

"use strict";
var arr = [];
arr[4] = "Item 4";
arr[8] = "Item 8";
var arr2 = [".", "!", "?"];
assertEquals(
    [, , , , 'Item 4', , , , 'Item 8', '.', '!', '?'], arr.concat(arr2));

;__ce.end(undefined);
