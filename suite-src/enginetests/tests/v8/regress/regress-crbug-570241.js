/*---
description: v8 mjsunit/regress/regress-crbug-570241.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2013 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertTrue(/(?<=12345123451234512345)/.test("12345123451234512345"));

;__ce.end(undefined);
