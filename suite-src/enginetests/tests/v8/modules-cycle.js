/*---
description: v8 mjsunit/modules-cycle.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import "./mjsunit-modules-skip-cycle_FIXTURE.js";
export {a as foo} from "./mjsunit-modules-skip-1_FIXTURE.js"

;__ce.end(undefined, $DONE);
