/*---
description: v8 mjsunit/es6/method-name-eval-arguments.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

(function TestSloppyMode() {
  var o = {
    eval() {
      return 1;
    },
    arguments() {
      return 2;
    },
  };

  assertEquals(1, o.eval());
  assertEquals(2, o.arguments());
})();

(function TestStrictMode() {
  'use strict';

  var o = {
    eval() {
      return 1;
    },
    arguments() {
      return 2;
    },
  };

  assertEquals(1, o.eval());
  assertEquals(2, o.arguments());
})();

;__ce.end(undefined);
