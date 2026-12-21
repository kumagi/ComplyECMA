/*---
description: v8 mjsunit/regress/regress-454568212.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const re = new RegExp("(a)\\1" + "b".repeat(32767));
try { "".match(re); } catch {}

;__ce.end(undefined);
