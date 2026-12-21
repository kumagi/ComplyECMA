/*---
description: v8 mjsunit/function-name-eval-shadowed.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertEquals(200, (function f() { eval("var f = 100"); f = 200; return f })());

;__ce.end(undefined);
