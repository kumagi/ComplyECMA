/*---
description: v8 mjsunit/regress/regress-crbug-1166095.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --trace-turbo-reduction

function foo() {
  const v11 = new Int8Array(150);
  Object(v11,...v11,v11);
}

for (i = 0; i < 100; i++)
  foo();

;__ce.end(undefined);
