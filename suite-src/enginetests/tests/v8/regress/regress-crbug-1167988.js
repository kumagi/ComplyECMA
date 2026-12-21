/*---
description: v8 mjsunit/regress/regress-crbug-1167988.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let o1 = {
  [() => {}]() {
    return super.m();
  }
};

let o2 = {
  get [() => {}]() {
    return super.m();
  }
};

let o3 = {
  [() => {}]: 1,
  m2() { super.x; }
};

;__ce.end(undefined);
