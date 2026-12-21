/*---
description: v8 mjsunit/regress/regress-crbug-1203122-1.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function main() {
  class C {
    m() {
      super.prototype;
    }
  }
  // Home object's __proto__ is a function.
  function f() {}
  C.prototype.__proto__ = f;

  let c = new C();

  f.prototype;
  c.m();
}

for (let i = 0; i < 100; ++i) {
  main();
}

;__ce.end(undefined);
