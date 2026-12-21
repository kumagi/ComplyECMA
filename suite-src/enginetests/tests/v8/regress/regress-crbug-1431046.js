/*---
description: v8 mjsunit/regress/regress-crbug-1431046.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation

function foo() {
  Object.defineProperty({}, undefined, { set: function () {} });
  obj = {};
  Object.defineProperty(obj, undefined, { get: function () {} });
  obj.x = 0;
  obj.y = 0;
  obj[Symbol.toStringTag] = "foo";
}
foo();
assertEquals('[object foo]', obj.toString());
foo();
assertEquals('[object foo]', obj.toString());

;__ce.end(undefined);
