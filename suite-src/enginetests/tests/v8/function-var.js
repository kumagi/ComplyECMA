/*---
description: v8 mjsunit/function-var.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

(function() {
  function f() {
    {
      function f() { return 42 }
    }
    function g() { return f }
    return g;
  }

  var g = f();
  var inner_f = g();
  assertEquals(42, inner_f());
})();

(function() {
  var y = 100;
  var z = (function y() { return y; });
  assertEquals(z, z());
})();

;__ce.end(undefined);
