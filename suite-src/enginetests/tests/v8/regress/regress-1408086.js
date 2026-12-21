/*---
description: v8 mjsunit/regress/regress-1408086.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const obj1 = {a:42};
const obj2 = {a:42};
function foo() {
    obj1.a = 13.37;
    return obj2;
}

class c1 extends foo {
    obj3 = 1;
}
new c1();
new c1();

;__ce.end(undefined);
