/*---
description: v8 mjsunit/es6/regress/regress-crbug-465671.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// This used to trigger crash because of an unhandled stack overflow.
function f() {
  var a = [10];
  try {
    f();
  } catch(e) {
    a.map(v => v + 1);
  }
}
f();

;__ce.end(undefined);
