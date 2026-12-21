/*---
description: v8 mjsunit/harmony/regress/regress-897436.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --enable-slow-asserts

async function* gen() {
  const alwaysPending = new Promise(() => {});
  alwaysPending.then = "non-callable then";
  yield alwaysPending;
}
gen().next();

;__ce.end(undefined, $DONE);
