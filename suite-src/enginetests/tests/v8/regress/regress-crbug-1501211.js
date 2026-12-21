/*---
description: v8 mjsunit/regress/regress-crbug-1501211.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
{
  let v1 = 1;
  for (let i2 = v1;i2 >= v1 &&i2 < 10000000000; i2 += v1) {
    const v9 = v1 && i2;
    ~v9;
    v1 = v9;
  }
}

;__ce.end(undefined);
