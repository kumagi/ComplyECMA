/*---
description: v8 mjsunit/regress/regress-504697280.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertThrows(() => {
  let re = new RegExp("(?=(a))" + "(?:a|b)".repeat(100000));
  re.exec("a");
}, SyntaxError, /Stack overflow/);

;__ce.end(undefined);
