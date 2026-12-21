/*---
description: v8 mjsunit/regress/regress-eval-context.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

(function() {
  'use strict';
  var x = 0;

  {
    let x = 1;
    assertEquals(1, eval("x"));
  }

  {
    let y = 2;
    assertEquals(0, eval("x"));
  }

  assertEquals(0, eval("x"));
})();

;__ce.end(undefined);
