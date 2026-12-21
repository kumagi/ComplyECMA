/*---
description: v8 mjsunit/modules-init4.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import "./mjsunit-modules-skip-init4a_FIXTURE.js"
export {foo, ns} from "./mjsunit-modules-skip-init4b_FIXTURE.js"

;__ce.end(undefined, $DONE);
