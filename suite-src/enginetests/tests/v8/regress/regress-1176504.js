/*---
description: v8 mjsunit/regress/regress-1176504.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation

function foo() {
  'use strict';
  x = 42;
}

__proto__ = {x: 1};

assertThrows(foo);
assertThrows(foo);

;__ce.end(undefined);
