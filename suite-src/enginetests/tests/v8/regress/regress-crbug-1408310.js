/*---
description: v8 mjsunit/regress/regress-crbug-1408310.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation
// Flags: --invocation-count-for-turbofan=1

Object.defineProperty(Object.prototype, "test", {});

class Base {
  constructor() {
    return new Proxy(this, {
      defineProperty(target, key) {
        return true;
      }
    });
  }
}
let key = "test";
class Child extends Base {
  [key] = "basic";
}
let c = new Child();
c = new Child();

;__ce.end(undefined);
