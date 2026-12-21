/*---
description: v8 mjsunit/regress/regress-crbug-1407080.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --max-lazy --no-jit-fuzzing

try { Function("") } catch (e) {}

;__ce.end(undefined);
