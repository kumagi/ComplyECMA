/*---
description: v8 mjsunit/regress/regress-crbug-364422411.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var r = Realm.create();
for (let i = 0; i < 3; i++) {
  var dst = {};
  var src = Realm.eval(r, "var o = {}; o.x = 1; o");
  Object.assign(dst, src);
}

;__ce.end(undefined);
