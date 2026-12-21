/*---
description: v8 mjsunit/regress/regress-460946135.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//
// Flags:

let PI = 0;
for (PI = -2205; PI < 24; PI++)
    [, PI, ...[-3, ...[42, -4294967301, ...[- 8993, ...Array()]]]];

;__ce.end(undefined);
