/*---
description: v8 mjsunit/regress/regress-crbug-1393375.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const rab = new ArrayBuffer(50, {"maxByteLength": 100});
const ta = new Int8Array(rab);
const evil = {};
evil.valueOf = function() {
  rab.resize(0);
  return 5;
}
ta.lastIndexOf(1, evil);

;__ce.end(undefined);
