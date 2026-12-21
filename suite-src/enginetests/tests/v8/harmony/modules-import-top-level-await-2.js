/*---
description: v8 mjsunit/harmony/modules-import-top-level-await-2.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


let m = import('./harmony-modules-skip-1_FIXTURE.js');
let m_namespace = await m;

assertEquals(42, m_namespace.life());

;__ce.end(undefined, $DONE);
