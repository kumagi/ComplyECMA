/*---
description: v8 mjsunit/regress/regress-519652102.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --stress-lazy-source-positions

(function f() {
  {
    let force_block_scope;
    eval(`
      {
        function f() {}
      }
      var g = (function g() { f(); })
    `);
  }
})();

;__ce.end(undefined);
