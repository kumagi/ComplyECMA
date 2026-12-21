/*---
description: v8 mjsunit/harmony/modules-import-top-level-await-3.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


let m1 = import('./harmony-modules-skip-1_FIXTURE.js');
let m1_namespace = await m1;

let m2 = import('./harmony-modules-skip-3_FIXTURE.js');
let m2_namespace = await m2;

assertEquals(42, m1_namespace.life());
assertEquals('42', m2_namespace.stringlife);

;__ce.end(undefined, $DONE);
