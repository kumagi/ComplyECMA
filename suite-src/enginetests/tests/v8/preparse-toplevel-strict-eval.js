/*---
description: v8 mjsunit/preparse-toplevel-strict-eval.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [onlyStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

"use strict";
var x = 1;
var g = eval("var y = 100; function h(s) { if (s) x = s; return x+y; }; h");

assertEquals(101, g());
assertEquals(102, g(2));
assertEquals(102, g(2));

;__ce.end(undefined);
