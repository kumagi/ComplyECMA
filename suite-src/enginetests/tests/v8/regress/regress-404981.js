/*---
description: v8 mjsunit/regress/regress-404981.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2014 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var large_object = new Array(5000001);
large_object.length = 23;

;__ce.end(undefined);
