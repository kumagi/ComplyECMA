/*---
description: v8 mjsunit/regress/regress-v8-9825.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

async function foo() {
  for (;;await[]) {
    break;
  }
}

foo();

;__ce.end(undefined, $DONE);
