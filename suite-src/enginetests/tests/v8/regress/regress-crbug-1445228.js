/*---
description: v8 mjsunit/regress/regress-crbug-1445228.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const AF = async function () {}.constructor;
class C extends AF {}
var f = new C("'use strict';");

;__ce.end(undefined, $DONE);
