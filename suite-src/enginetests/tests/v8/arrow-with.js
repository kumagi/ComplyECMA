/*---
description: v8 mjsunit/arrow-with.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function f() { with ({}) { return (()=>this)() } }
var o = {}
assertEquals(o, f.call(o))

;__ce.end(undefined);
