/*---
description: v8 mjsunit/regress/regress-11491.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function test() {
  // Create a generator constructor with the maximum number of allowed parameters.
  const args = new Array(65526);
  function* gen() {}
  const c = gen.constructor.apply(null, args);

  // 'c' having 65535 parameters causes the parameters/registers fixed array
  // attached to the generator object to be considered a large object.
  // We call it twice so that it both covers the CreateJSGeneratorObject() C++
  // runtime function as well as the CreateGeneratorObject() CSA builtin.
  c();
  c();
}

test();

;__ce.end(undefined);
