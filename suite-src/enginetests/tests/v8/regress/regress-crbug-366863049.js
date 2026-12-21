/*---
description: v8 mjsunit/regress/regress-crbug-366863049.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
class A {
  constructor() {
    new class B {
      [() => super._proto__] = 1();
    };
  }
};

assertThrows(() => new A);

;__ce.end(undefined);
