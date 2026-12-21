/*---
description: v8 mjsunit/regress/regress-441360078.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags:


function PI(PI, ...E) {
    return E[0] + E[[[PI].set].bind - 1];
}
for (E = 0; E < 9986; ++E)
    [[[].set].get].filter(PI);

;__ce.end(undefined);
