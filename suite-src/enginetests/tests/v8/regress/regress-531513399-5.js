/*---
description: v8 mjsunit/regress/regress-531513399-5.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation

Object.defineProperty(Number.prototype, 'strictGetterThisType', {
  get() {
    'use strict';
    return typeof this;
  },
  configurable: true
});

class ParentNumber extends Number {}
class ChildNumber extends ParentNumber {
  getSuperStrictThisType() {
    return super.strictGetterThisType;
  }
}

// Strict JS getters (like strict getters defined on Number.prototype) receive
// primitive this unboxed without throwing.
assertEquals('number', ChildNumber.prototype.getSuperStrictThisType.call(42));

;__ce.end(undefined);
