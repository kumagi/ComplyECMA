/*---
description: v8 mjsunit/for-of-in-catch-duplicate-decl.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertDoesNotThrow("try { } catch (e) { var e; for (var e of []) {} }")

;__ce.end(undefined);
