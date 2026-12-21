/*---
description: v8 mjsunit/regress/regress-352690885-1.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

new class {
  constructor() {
      new class extends ((var_1) => {
      eval(`
              super.__proto__;
          `);
      return Object;
      })() {
      }
  }
};

;__ce.end(undefined);
