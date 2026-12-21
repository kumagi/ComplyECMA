/*---
description: v8 mjsunit/regress/regress-crbug-1470560.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let one = { valueOf() { Array.prototype[1] = 1; } };
let ar = new Uint8ClampedArray([one,,]);
assertEquals(ar.length, 2);
assertEquals(ar[0], 0);
assertEquals(ar[1], 0);

;__ce.end(undefined);
