/*---
description: v8 mjsunit/regress/regress-preparse-inner-arrow-duplicate-parameter.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertThrows("()=>{ (x,x)=>1 }", SyntaxError)

;__ce.end(undefined);
