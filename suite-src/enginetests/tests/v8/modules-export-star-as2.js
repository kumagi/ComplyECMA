/*---
description: v8 mjsunit/modules-export-star-as2.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

export * as self from "./modules-export-star-as2.js";
export * as self_again from "./modules-export-star-as2.js";
import {self as myself} from "./modules-export-star-as2.js";
import {self_again as myself_again} from "./modules-export-star-as2.js";

assertEquals(["self", "self_again"], Object.keys(myself));
assertEquals(myself, myself.self);
assertEquals(myself_again, myself.self_again);
assertEquals(myself, myself_again);

assertThrows(_ => self, ReferenceError);
assertThrows(_ => self_again, ReferenceError);

;__ce.end(undefined, $DONE);
