/*---
description: v8 mjsunit/regress/regress-v8-12729.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import * as ns from './regress-regress-v8-12729-1_FIXTURE.js';
export function getNS() {
  return Object.keys(ns);
}

;__ce.end(undefined, $DONE);
