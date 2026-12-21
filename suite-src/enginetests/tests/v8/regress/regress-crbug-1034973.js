/*---
description: v8 mjsunit/regress/regress-crbug-1034973.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let x = 0;
let a = {x, 0:({x:4e14,y:4}), x};

;__ce.end(undefined);
