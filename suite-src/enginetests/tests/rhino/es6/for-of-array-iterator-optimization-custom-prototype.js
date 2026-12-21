/*---
description: rhino es6/for-of-array-iterator-optimization-custom-prototype.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --allow-natives-syntax
function testForOf() {
  let proto = Object.create(Array.prototype);
  proto[1] = 'element';

  let arr = [1, , 3];
  Object.setPrototypeOf(arr, proto);

  let results = [];
  let resultsIx = 0;
  for (var i of arr) {
    results[resultsIx++] = i;
  }
  return results;
}

assertEquals([1, 'element', 3], testForOf());

"success";

;__ce.end(undefined);
