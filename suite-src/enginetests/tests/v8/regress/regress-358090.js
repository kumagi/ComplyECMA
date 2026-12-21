/*---
description: v8 mjsunit/regress/regress-358090.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2014 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var x = Array(100000);
y =  Array.apply(Array, x);
y.unshift(4);
y.shift();

;__ce.end(undefined);
