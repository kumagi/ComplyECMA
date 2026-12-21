/*---
description: v8 mjsunit/regress/regress-crbug-595657.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --stack-size=100

function test() {
  try {
    test();
  } catch(e) {
    /(\2)(a)/.test("");
  }
}

test();

;__ce.end(undefined);
