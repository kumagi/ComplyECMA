/*---
description: v8 mjsunit/harmony/modules-import-attributes-4.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


import json from './harmony-modules-skip-1_FIXTURE.json' with { type: 'json', notARealAssertion: 'value'};

assertEquals(42, json.life);

;__ce.end(undefined, $DONE);
