/*---
description: v8 mjsunit/es6/regress/regress-4056.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function strictFunctionArrowEval(s) {
  "use strict";
  return (()=>eval(s))();
};

assertEquals(strictFunctionArrowEval("42"), 42)

;__ce.end(undefined);
