/*---
description: v8 mjsunit/regress/regress-459955.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function f(x) {
 var v;
 if (x) v = 0;
 return v <= 1;
}
assertFalse(f(false));

;__ce.end(undefined);
