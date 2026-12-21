/*---
description: v8 mjsunit/harmony/modules-import-rqstd-order-top-level-await-8.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


assertEquals(globalThis.test262, [
  '1_udir_a', '1_udir_b', '2', '1_uind'
]);

import './harmony-modules-skip-1-rqstd-order-indirect-unreached-top-level-await_FIXTURE.js';
import './harmony-modules-skip-2-rqstd-order_FIXTURE.js';

;__ce.end(undefined, $DONE);
