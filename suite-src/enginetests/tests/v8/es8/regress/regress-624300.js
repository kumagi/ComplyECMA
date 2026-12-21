/*---
description: v8 mjsunit/es8/regress/regress-624300.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

(function f() {
  try {
    f();
  } catch (e) {
    (async() => await 1).length;
  }
})();

;__ce.end(undefined, $DONE);
