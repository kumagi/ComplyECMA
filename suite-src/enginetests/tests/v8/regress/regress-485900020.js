/*---
description: v8 mjsunit/regress/regress-485900020.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const buf = new ArrayBuffer(8, { maxByteLength: 8 });
const ta = new Uint8Array(buf);
let speciesCalled = false;
ta.constructor = {
  [Symbol.species]: function(...args) {
    speciesCalled = true;
    assertEquals(["object", "number"], args.map(x => typeof x));
    return ta;
  }
};
ta.subarray(0);
assertTrue(speciesCalled);

;__ce.end(undefined);
