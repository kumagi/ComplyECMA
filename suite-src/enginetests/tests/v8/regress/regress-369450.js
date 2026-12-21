/*---
description: v8 mjsunit/regress/regress-369450.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2014 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --allow-natives-syntax --enable-slow-asserts

var v = [1.3];
v.length = 0;

var json = JSON.stringify(v);
assertEquals("[]", json);

Array.prototype[0] = 5.5;
var arr = [].concat(v, [{}], [2.3]);
assertEquals([{}, 2.3], arr);

;__ce.end(undefined);
