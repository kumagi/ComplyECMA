/*---
description: v8 mjsunit/harmony/modules-import-4.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


try {
  import(x);
  let x;
  assertUnreachable();
} catch(e) {
  assertEquals("ReferenceError", e.name);
}

;__ce.end(undefined, $DONE);
