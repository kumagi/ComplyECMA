/*---
description: v8 mjsunit/regress/regress-8510-2.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --enable-lazy-source-positions

try {
  (function () {
    eval(`
      function assertLocation() {}
      (function foo() {
        var x = 1;
        assertLocation();
        throw new Error();
      })();
    `);
  })();
} catch (e) {
  print(e.stack);
}

try {
  (function () {
    var assertLocation = 2;
    (function () {
      eval(`
        function assertLocation() {}
        (function foo() {
          var x = 1;
          assertLocation();
          throw new Error();
        })();
      `);
    })();
  })();
} catch (e) {
  print(e.stack);
}

;__ce.end(undefined);
