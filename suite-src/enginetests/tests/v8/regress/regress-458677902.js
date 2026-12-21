/*---
description: v8 mjsunit/regress/regress-458677902.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags:

var __v_24 = 100000;
  var __v_25 = new Array(__v_24);
  for (var __v_26 = 0; __v_26 < __v_24; __v_26++) {
    __v_25[__v_26] = /* NumberMutator: Replaced 0.5 with 14.5 */14.5;
  }
  for (var __v_26 = 0; __v_26 < 10; __v_26++) {
 __v_25[__v_26] = __v_26;
  }

;__ce.end(undefined);
