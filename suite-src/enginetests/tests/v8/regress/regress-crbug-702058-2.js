/*---
description: v8 mjsunit/regress/regress-crbug-702058-2.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --allow-natives-syntax

var arr = [];
for (var i = 0; i < 100000; i++) arr[i] = 0.1;
var fromIndex = {valueOf: function() { arr.length = 0; }};
arr.indexOf(1.1, fromIndex);

;__ce.end(undefined);
