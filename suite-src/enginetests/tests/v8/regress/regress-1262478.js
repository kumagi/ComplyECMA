/*---
description: v8 mjsunit/regress/regress-1262478.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let __v_0 = [];
Object.defineProperty(__v_0, 'length', { writable: false });
function __f_5() { return  __v_0;  }
assertThrows(() => Array.of.call(__f_5), TypeError);

;__ce.end(undefined);
