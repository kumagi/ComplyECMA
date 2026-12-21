/*---
description: v8 mjsunit/regress/regress-390503430.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --turbofan
// Flags: --typed-array-length-loading

var ta = new Int8Array();
for (var i = 0; i < 10000; ++i) {
  i % ta.length;
}

;__ce.end(undefined);
