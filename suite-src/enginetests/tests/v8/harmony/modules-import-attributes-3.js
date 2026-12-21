/*---
description: v8 mjsunit/harmony/modules-import-attributes-3.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


import {life} from './harmony-modules-skip-imports-attributes-json-1_FIXTURE.js';

assertEquals(42, life());

;__ce.end(undefined, $DONE);
