/*---
description: v8 mjsunit/regress/regress-352690885-5.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --expose-gc

for (let j = 0; j < 10; j++) {
  new class {
    constructor() {
      try {
        new class {
          [new class extends(() => {
             super.__proto__;
             return Object;
           })() {}()] = eval();
        }
        ();
      } catch (error) {
        console.log(error);
      }
    }
  }
  ();

  if (j == 8) {
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
    gc();
  }
}

;__ce.end(undefined);
