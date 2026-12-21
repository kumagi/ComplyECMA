/*---
description: v8 mjsunit/regress/regress-crbug-658528.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function f() {
  eval("var x = 1");
  const x = 2;
}

assertThrows(f, SyntaxError);

;__ce.end(undefined);
