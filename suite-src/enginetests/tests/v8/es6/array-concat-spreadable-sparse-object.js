/*---
description: v8 mjsunit/es6/array-concat-spreadable-sparse-object.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [onlyStrict]
---*/
// Copyright 2014 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

"use strict";
var obj = { length: 5 };
obj[Symbol.isConcatSpreadable] = true;
assertEquals(new Array(5), [].concat(obj));

obj.length = 4000;
assertEquals(new Array(4000), [].concat(obj));

;__ce.end(undefined);
