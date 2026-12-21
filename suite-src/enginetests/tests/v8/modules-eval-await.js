/*---
description: v8 mjsunit/modules-eval-await.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

{
  let f;
  eval('f = (await) => { return await + 1; }');
  print(f(42));
}

;__ce.end(undefined);
