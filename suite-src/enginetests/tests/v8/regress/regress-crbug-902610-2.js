/*---
description: v8 mjsunit/regress/regress-crbug-902610-2.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

  // Make a function with 65535 args. This should throw a SyntaxError because -1
  // is reserved for the "don't adapt arguments" sentinel.

var a = [];
for (let i = 0; i < 65535; i++) {
  a.push("x" + i);
}
assertThrows(()=>eval("(" + a.join(",") + ")=>{}"));

;__ce.end(undefined);
