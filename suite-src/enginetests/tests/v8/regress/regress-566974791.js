/*---
description: v8 mjsunit/regress/regress-566974791.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-force-slow-path

const inner = new Array(1e6).fill(1);
const outer = new Array(300).fill(inner);
assertThrows(() => outer.flat(), RangeError);

;__ce.end(undefined);
