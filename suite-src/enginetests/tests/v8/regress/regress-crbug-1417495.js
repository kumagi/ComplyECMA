/*---
description: v8 mjsunit/regress/regress-crbug-1417495.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --stack-size=100

let arr = [];
class Base {
  x = arr.push();
}

class Child extends Base {
  constructor() {
    arr = () => {
      try { arr(); } catch {  /* max call stack size error */ }
      super();  // arr.push called after super() -> non callable error
    };
    arr();
  }
}

assertThrows(() => new Child(), TypeError, /arr.push is not a function/);

;__ce.end(undefined);
