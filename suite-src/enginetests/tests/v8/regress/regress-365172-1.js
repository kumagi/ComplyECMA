/*---
description: v8 mjsunit/regress/regress-365172-1.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2014 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --track-field-types

var b1 = {d: 1}; var b2 = {d: 2};
var f1 = {x: 1}; var f2 = {x: 2};
f1.b = b1;
f2.x = {};
b2.d = 4.2;
f2.b = b2;
var x = f1.x;

;__ce.end(undefined);
