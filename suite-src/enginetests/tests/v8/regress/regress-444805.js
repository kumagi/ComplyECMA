/*---
description: v8 mjsunit/regress/regress-444805.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js, v8-regress-regress-444805.js-script]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

try {
  d8.file.execute("test/mjsunit/regress/regress-444805.js-script");
} catch (e) {
}

;__ce.end(undefined);
