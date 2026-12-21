/*---
description: v8 mjsunit/regress/regress-v8-6716.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function f() {}
var a = Array(2 ** 16 - 10);  // Elements in large-object-space.
f.bind(...a);

;__ce.end(undefined);
