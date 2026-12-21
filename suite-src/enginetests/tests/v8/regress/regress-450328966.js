/*---
description: v8 mjsunit/regress/regress-450328966.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const err = new Error();
class B {
  m() {
    return super.stack;
  }
}

Object.setPrototypeOf(B.prototype, err);
const b = new B();
b.m.call(0x4141414 >> 1);

;__ce.end(undefined);
