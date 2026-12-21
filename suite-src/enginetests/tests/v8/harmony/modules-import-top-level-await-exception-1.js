/*---
description: v8 mjsunit/harmony/modules-import-top-level-await-exception-1.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --ignore-unhandled-promises

let ran = false;
let m = import('./harmony-modules-skip-2_FIXTURE.js');
await m.then(
  () => {
    assertUnreachable();
  },
  (e) => {
    assertEquals(e.message, '42 is not the answer');
    ran = true;
  });

assertEquals(ran, true);

;__ce.end(undefined, $DONE);
