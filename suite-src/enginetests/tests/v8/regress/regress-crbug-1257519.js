/*---
description: v8 mjsunit/regress/regress-crbug-1257519.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation

var a = "hello";
function foo(i) {
  var x = a[i];
  return x;
}

// Set up the KeyedLoadIC for monomorphic string load.
foo(4);
foo(4);
foo(4);
// That also handles out of bounds indexes.
assertEquals(foo(8), undefined);

// Add a negative indexed property (not an element, so the
// NoElement protector will not fire).
Object.prototype[-1] = 2;
assertEquals(2, foo(-1));

;__ce.end(undefined);
