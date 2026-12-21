/*---
description: v8 mjsunit/regress/regress-v8-12729-1.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import {getNS} from './regress-regress-v8-12729_FIXTURE.js';

assertThrows(
    getNS, ReferenceError, 'Cannot access \'default\' before initialization');
export default 0;

;__ce.end(undefined, $DONE);
