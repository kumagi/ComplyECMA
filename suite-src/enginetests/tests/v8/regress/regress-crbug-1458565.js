/*---
description: v8 mjsunit/regress/regress-crbug-1458565.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

class C1 {
  constructor() {
    const o = {
      boom() {
        class C2 extends super.constructor {
          static boom_s = 42();
        };
        return C2;
      },
    };
    o.boom();

    // Needed to make sure constructor has a context.
    function F17() {
      o;
    }
  }
}
assertThrows(() => { new C1(); }, TypeError);

;__ce.end(undefined);
