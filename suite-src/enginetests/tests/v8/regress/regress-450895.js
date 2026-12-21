/*---
description: v8 mjsunit/regress/regress-450895.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --allow-natives-syntax

var v = new Array();
Object.freeze(v);
v = v.concat(0.5);

;__ce.end(undefined);
