/*---
description: v8 mjsunit/handle-count-ast.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --check-handle-count

var ones = eval("[" + Array(12 * 1024).join("1,") + 1 + "]")

var sum = 0;
for (var i = 0; i < ones.length; i++) {
    sum += ones[i];
}

;__ce.end(undefined);
