/*---
description: v8 mjsunit/harmony/regress/regress-440585463.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function dispose() {
  return 42;
}

async function test() {
  await using a = {[Symbol.dispose]: dispose.bind()};
}
test();

;__ce.end(undefined, $DONE);
