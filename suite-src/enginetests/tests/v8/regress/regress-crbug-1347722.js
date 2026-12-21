/*---
description: v8 mjsunit/regress/regress-crbug-1347722.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const proxy = new Proxy(Int16Array, {"get": () => { throw 'lol'; }});
const rab = new ArrayBuffer(1632, {"maxByteLength": 4096});
try {
  new proxy(rab);
} catch {
}

;__ce.end(undefined);
