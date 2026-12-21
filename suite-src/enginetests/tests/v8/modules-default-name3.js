/*---
description: v8 mjsunit/modules-default-name3.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import {default as goo} from "./mjsunit-modules-skip-default-name3_FIXTURE.js";
assertEquals(
    {value: "default", configurable: true, writable: false, enumerable: false},
    Reflect.getOwnPropertyDescriptor(goo, 'name'));

;__ce.end(undefined, $DONE);
