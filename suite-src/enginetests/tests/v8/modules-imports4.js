/*---
description: v8 mjsunit/modules-imports4.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import {b, c} from "./mjsunit-modules-skip-2_FIXTURE.js";
import {a, set_a} from "./mjsunit-modules-skip-1_FIXTURE.js";
import x from "./mjsunit-modules-skip-2_FIXTURE.js";

assertEquals(42, x);

assertEquals(1, a);
assertEquals(1, b);
assertEquals(1, c);

set_a(2);
assertEquals(2, a);
assertEquals(2, b);
assertEquals(2, c);

assertThrows(() => a = 3, TypeError);
assertThrows(() => b = 3, TypeError);
assertThrows(() => c = 3, TypeError);

assertEquals(2, a);
assertEquals(2, b);
assertEquals(2, c);

assertThrows(() => x = 43, TypeError);
assertEquals(42, x);

;__ce.end(undefined, $DONE);
