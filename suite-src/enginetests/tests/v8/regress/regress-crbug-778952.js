/*---
description: v8 mjsunit/regress/regress-crbug-778952.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertThrows(function() {
  const p = new Proxy({}, {});
  (new Set).add(p);  // Compute the hash code for p.
  null[p] = 0;
});

;__ce.end(undefined);
