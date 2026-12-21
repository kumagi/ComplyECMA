/*---
description: v8 mjsunit/regress/regress-crbug-329693878.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

{
  class Outer {
    #a() { return 'Outer'; }
    a() { return this.#a(); }
    test() {
      return class  {
        static #a() { return 'Inner'; }
        static a() { return this.#a(); }
        b = undefined();
      };
    }
  }
  const obj = new Outer;
  const C = obj.test();
  assertThrows(() => obj.a.call(new C));
}

;__ce.end(undefined);
