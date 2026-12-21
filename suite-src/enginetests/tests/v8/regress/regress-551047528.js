/*---
description: v8 mjsunit/regress/regress-551047528.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --compile-hints-magic --parallel-compile-tasks-for-eager-toplevel

function outer() {
  class C {
    x = () => 1;
  }
  return new C();
}

//# allFunctionsCalledOnLoad

;__ce.end(undefined);
