/*---
description: v8 mjsunit/es6/for-of-array-iterator-optimization-custom-prototype.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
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

;__ce.end(undefined);
