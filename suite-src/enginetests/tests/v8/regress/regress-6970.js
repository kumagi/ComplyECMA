/*---
description: v8 mjsunit/regress/regress-6970.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertEquals(42, (({a = {b} = {b: 42}}) => a.b)({}));
assertEquals(42, b);

;__ce.end(undefined);
