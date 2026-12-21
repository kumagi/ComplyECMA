/*---
description: v8 mjsunit/modules-imports7.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import {a} from "./mjsunit-modules-skip-6_FIXTURE.js";
assertEquals(10, a);

;__ce.end(undefined, $DONE);
