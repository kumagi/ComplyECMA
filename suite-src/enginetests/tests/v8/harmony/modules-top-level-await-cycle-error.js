/*---
description: v8 mjsunit/harmony/modules-top-level-await-cycle-error.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags:--harmony-top-level-await --ignore-unhandled-promises

try {
  await import('./harmony-modules-skip-top-level-await-cycle-error_FIXTURE.js');
  assertUnreachable();
} catch(e) {
  assertEquals(e.message, 'Error in modules-skip-top-level-await-cycle-error-throwing.mjs');
}

;__ce.end(undefined, $DONE);
