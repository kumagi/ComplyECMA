/*---
description: v8 mjsunit/harmony/regress/regress-369652654.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --ignore-unhandled-promises --stack-size=100 --js-staging

async function loop() {
  function disposal() {}
  const stack = new AsyncDisposableStack();
  stack[Symbol.dispose] = disposal;
  stack.use(stack).disposeAsync();
  return await loop();
}
assertThrowsAsync(loop(), RangeError);

;__ce.end(undefined, $DONE);
