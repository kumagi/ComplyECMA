/*---
description: v8 mjsunit/regress/regress-crbug-451016.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --turbo-filter=STRICT_EQUALS

var value = NaN;
for (i = 0; i < 256; i++) {
  value === "A" || value === "B";
}

;__ce.end(undefined);
