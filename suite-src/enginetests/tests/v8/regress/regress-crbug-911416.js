/*---
description: v8 mjsunit/regress/regress-crbug-911416.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertEquals(7, ({[Symbol.hasInstance.description]:7})["Symbol.hasInstance"]);

;__ce.end(undefined);
