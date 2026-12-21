/*---
description: v8 mjsunit/harmony/regress/regress-crbug-1492391.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const v1 = Array.fromAsync;
const v2 = [-6.752893033403886];
const o3 = {
};
Object.defineProperty(o3, "type", { configurable: true, enumerable: true, set: v1 });
o3.type = v2;

;__ce.end(undefined, $DONE);
