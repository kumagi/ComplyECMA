/*---
description: v8 mjsunit/regress/regress-crbug-1453718.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const o0 = {};
for (let v1 = 0; v1 < 10; v1++) {
  const t3 ="imul".constructor;
  const v4 = new t3();
  v4.charCodeAt();
  class C7 extends o0.constructor {
    static [v4];
  }
  v4.toLowerCase();
}

;__ce.end(undefined);
