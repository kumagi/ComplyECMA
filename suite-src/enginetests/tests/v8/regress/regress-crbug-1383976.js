/*---
description: v8 mjsunit/regress/regress-crbug-1383976.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let __v_34 =
{
  a: -9007199254740990,
  b: 0
};
let __v_35 = {
  a: 2,
  b: 0
};
  Object.defineProperty(__v_34, "b", {
    value: 4.2,
  });
let __v_36 = {
  a: "foo",
  b: 0
};
  Object.defineProperty(__v_35, "a",
  {
    value: 2,
  });

;__ce.end(undefined);
