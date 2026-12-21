/*---
description: v8 mjsunit/regress/regress-crbug-899535.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let a = [1.1, 2.2, 3.3];
a.includes(4.4, { toString: () => a.length = 0 });

;__ce.end(undefined);
