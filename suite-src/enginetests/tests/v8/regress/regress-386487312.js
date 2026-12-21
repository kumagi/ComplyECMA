/*---
description: v8 mjsunit/regress/regress-386487312.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertEquals(
    '-0.000001234499999999999996546707660416419827242862083949148654937744140625000000000000000000000000000000000',
    (-.0000012345).toPrecision(100));

;__ce.end(undefined);
