/*---
description: v8 mjsunit/regress/regress-v8-11290.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertEquals("zzz".match(/(z(?=.)){2}/), ["zz", "z"]);

;__ce.end(undefined);
