/*---
description: v8 mjsunit/modules-namespace-super-access-tdz.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import * as ns from './modules-namespace-super-access-tdz.js';

class A { constructor() { return ns; } }
class B extends A {
  constructor() {
    super();
    super.foo = 14;
  }
}

assertThrows(() => new B(), ReferenceError);

export let foo = 42;

;__ce.end(undefined, $DONE);
