/*---
description: v8 mjsunit/modules-namespace2.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertEquals(
    ["b", "c", "get_a", "ns2", "set_a", "zzz", Symbol.toStringTag],
    Reflect.ownKeys(ns));

import * as foo from "./mjsunit-modules-skip-1_FIXTURE.js";
assertSame(foo.a, ns.b);
assertSame(foo.a, ns.c);
assertSame(foo.get_a, ns.get_a);
assertSame(foo.set_a, ns.set_a);
assertEquals(123, ns.zzz);

assertSame(ns, ns.ns2.ns);
import * as ns from "./mjsunit-modules-skip-namespace_FIXTURE.js";
export {ns};

;__ce.end(undefined, $DONE);
