/*---
description: v8 mjsunit/regress/regress-430654948.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags:

function makeArray(x) { return [x]; }

let i = 0;
for (const v of [-undefined, true]) {
  function bar(x) {
    makeArray(undefined);
    return makeArray(x);
  }

  const result = bar(v);
  if(i == 0) assertEquals([NaN], result);
  if(i == 1) assertEquals([true], result);
  ++i;
}

;__ce.end(undefined);
