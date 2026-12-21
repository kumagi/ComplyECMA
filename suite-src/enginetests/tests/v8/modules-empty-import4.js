/*---
description: v8 mjsunit/modules-empty-import4.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import "./mjsunit-modules-skip-empty-import_FIXTURE.js";
import {} from "./mjsunit-modules-skip-empty-import_FIXTURE.js";
export {} from "./mjsunit-modules-skip-empty-import_FIXTURE.js";
import {counter} from "./mjsunit-modules-skip-empty-import-aux_FIXTURE.js";
assertEquals(1, counter);

;__ce.end(undefined, $DONE);
