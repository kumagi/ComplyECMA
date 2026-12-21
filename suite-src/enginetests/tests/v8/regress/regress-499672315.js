/*---
description: v8 mjsunit/regress/regress-499672315.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

class Outer {
  #x = 100;
  static create() {
    let storedFunc;
    const C = class Inner extends ({
      getBase() {
        storedFunc = (obj) => obj.#x;
        return Outer;
      }
    }).getBase() {
      #x = 200;
    };
    return { C, storedFunc };
  }
}

const { C, storedFunc } = Outer.create();
const instance = new C();
assertEquals(100, storedFunc(instance));

;__ce.end(undefined);
