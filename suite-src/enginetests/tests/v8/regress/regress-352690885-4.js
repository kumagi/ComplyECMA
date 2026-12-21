/*---
description: v8 mjsunit/regress/regress-352690885-4.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --stress-lazy-source-positions

new class {
  constructor() {
    new class {
      [new class extends(() => {
         try {
           super.test = 0;
         } catch {
         }

         return Array;
       })() {

      }()] = super.test;
    };
  }
};

;__ce.end(undefined);
