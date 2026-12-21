/*---
description: v8 mjsunit/regress/regress-crbug-876443.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//
// Flags:

var a = [5.65];
a.splice(0);
var b = a.splice(-4, 9, 10);

;__ce.end(undefined);
