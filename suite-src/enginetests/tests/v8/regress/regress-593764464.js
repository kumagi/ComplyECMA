/*---
description: v8 mjsunit/regress/regress-593764464.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertThrows(
    () => eval('(async function() { for await (let a, [a] of x) {} })'),
    SyntaxError, "Identifier 'a' has already been declared");

;__ce.end(undefined);
