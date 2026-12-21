/*---
description: v8 mjsunit/harmony/regress/regress-402863536.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation --invocation-count-for-turbofan=1

class C1 {
  constructor() {
    return globalThis;
  }
}
class C2 extends C1 {
  field = 'abc';
}
new C2();
new C2();
Object.seal(globalThis);

assertThrows(() => new C2(), TypeError);

;__ce.end(undefined);
