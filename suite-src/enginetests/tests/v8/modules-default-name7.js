/*---
description: v8 mjsunit/modules-default-name7.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import {default as goo} from "./mjsunit-modules-skip-default-name7_FIXTURE.js";
let descr = Reflect.getOwnPropertyDescriptor(goo, 'name');
assertEquals(descr,
    {value: descr.value, configurable: true, writable: true, enumerable: false});
assertEquals("yo", descr.value());

;__ce.end(undefined, $DONE);
