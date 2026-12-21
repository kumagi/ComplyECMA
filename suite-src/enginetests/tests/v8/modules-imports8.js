/*---
description: v8 mjsunit/modules-imports8.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import {a, b} from "./mjsunit-modules-skip-9_FIXTURE.js";
assertSame(a, b);
assertEquals(42, a.default);
assertEquals(1, a.a);

;__ce.end(undefined, $DONE);
