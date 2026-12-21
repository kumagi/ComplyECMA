/*---
description: v8 mjsunit/harmony/modules-import-rqstd-order-async-subgraph.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


import "./harmony-modules-skip-async-subgraph-start_FIXTURE.js"

assertEquals(globalThis.test_order, [
  'async before', 'async after', '1', '2', 'x', 'start'
]);

;__ce.end(undefined, $DONE);
