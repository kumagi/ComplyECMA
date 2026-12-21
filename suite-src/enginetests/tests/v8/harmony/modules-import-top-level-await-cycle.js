/*---
description: v8 mjsunit/harmony/modules-import-top-level-await-cycle.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//

import * as m1 from './harmony-modules-skip-1-top-level-await-cycle_FIXTURE.js'
import * as m2 from './harmony-modules-skip-2-top-level-await-cycle_FIXTURE.js'
import * as m3 from './harmony-modules-skip-3-top-level-await-cycle_FIXTURE.js'

assertSame(m1.m1.m.m.life, m1.m2.m.m.life);
assertSame(m1.m1.m.m.life, m2.m.m.life);
assertSame(m1.m1.m.m.life, m3.m.m.life);

let m4 = await import('./harmony-modules-skip-1_FIXTURE.js');
assertSame(m1.m1.m.m.life, m4.life);

;__ce.end(undefined, $DONE);
