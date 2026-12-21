/*---
description: v8 mjsunit/regress/regress-364904763.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertEquals(
    '123xHelloxworld', '123\u00a0Hello\n \nworld'.replace(/\s+/g, 'x'));
assertEquals(
    '123xHelloxworld', '123\u00a0Hello\n \nworld'.replace(/\s+/g, 'x'));

;__ce.end(undefined);
