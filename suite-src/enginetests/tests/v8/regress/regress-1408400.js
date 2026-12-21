/*---
description: v8 mjsunit/regress/regress-1408400.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags:

for (let v0 = 0; v0 < 89; v0++) {
  function f3() {
  }
  class C7 extends Uint8Array {
      7 = f3;
  }
  const v8 = new C7(1111953);
  for (let v9 = 0; v9 < 91; v9++) {
  }
}

;__ce.end(undefined);
