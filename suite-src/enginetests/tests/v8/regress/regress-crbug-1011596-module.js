/*---
description: v8 mjsunit/regress/regress-crbug-1011596-module.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

export function foo() {
  { label: 1 }
  return 42;
}

;__ce.end(undefined);
