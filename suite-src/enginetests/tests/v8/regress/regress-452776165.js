/*---
description: v8 mjsunit/regress/regress-452776165.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//
// Flags: --for-of-optimization

assertThrows(() => {
  let iterProto = Object.getPrototypeOf(new Uint8Array(1)[Symbol.iterator]());
  iterProto.next = 1;
  for (let _ of new Uint8Array(1)) {
  }
}, TypeError);

assertThrows(() => {
  const iter = [1, 2, 3][Symbol.iterator]();
  iter.next = null;
  for (let _ of iter) {
  }
}, TypeError);

;__ce.end(undefined);
