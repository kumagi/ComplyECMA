/*---
description: v8 mjsunit/regress/regress-crbug-572590.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --expose-gc --verify-heap

function g() { }
var f = g.bind();
f.__defineGetter__('length', g);
gc();

;__ce.end(undefined);
