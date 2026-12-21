/*---
description: v8 mjsunit/modules-namespace-super-property-set.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

export let foo = 42;

import * as ns from './modules-namespace-super-property-set.js';

class A { constructor() { return ns; } }
class B extends A {
  constructor() {
    super();
    super.foo = 14;
  }
}

assertThrows(() => new B(), TypeError);

;__ce.end(undefined, $DONE);
