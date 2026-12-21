/*---
description: v8 mjsunit/modules-star-exports-indirect-cycle.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Test that star exports combined with circular indirect exports resolve
// correctly.  Module "a" star-exports from "b", "c", and "d".  Both "b" and
// "d" re-export {foo} from "a" (circular), while "c" provides the actual
// binding (export let foo = 1).  Resolution must find the binding in "c"
// without throwing on the cycles through "b" and "d".

import "./mjsunit-modules-skip-star-exports-indirect-cycle-a_FIXTURE.js";

import {foo} from "./mjsunit-modules-skip-star-exports-indirect-cycle-a_FIXTURE.js";
assertEquals(1, foo);

;__ce.end(undefined, $DONE);
