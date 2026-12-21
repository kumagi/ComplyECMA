/*---
description: v8 mjsunit/regress/regress-crbug-569534.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var array = [,0.5];
array.length = 0;
for (var i in array) {}

;__ce.end(undefined);
