/*---
description: v8 mjsunit/regress/regress-1255368.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-regexp-tier-up --no-enable-experimental-regexp-engine
// Flags: --no-regexp-interpret-all

const arr = new Array(20000).fill([1]);
const regexp = RegExp(JSON.stringify(arr));
assertThrows(() => regexp.exec(), SyntaxError, /Regular expression too large/);

;__ce.end(undefined);
