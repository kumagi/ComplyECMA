/*---
description: v8 mjsunit/regress/regress-1145990.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2020 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

class B { }

class C extends B {
  #field = 'test';
}

for (let i = 0; i < 10000; i++) {
  new C();
}

;__ce.end(undefined);
