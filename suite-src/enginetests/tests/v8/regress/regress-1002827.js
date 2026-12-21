/*---
description: v8 mjsunit/regress/regress-1002827.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --allow-natives-syntax --expose-gc

var PI = new Proxy(this, {
  get() {
      PI();
  }
});

assertThrows(() => new gc(PI, {}), TypeError);

;__ce.end(undefined);
