/*---
description: v8 mjsunit/regress/regress-457452276.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let key = 631871597;
let map = new Map();
map.set(key, 42);

;__ce.end(undefined);
