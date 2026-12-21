/*---
description: v8 mjsunit/regress/regress-crbug-1264828.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation

{
  class C {
    x = Object.freeze(this);
  }
  // Call once to install slow handler.
  assertThrows(() => { new C(); });
  // Hit the slow handler.
  assertThrows(() => { new C(); });
}

;__ce.end(undefined);
