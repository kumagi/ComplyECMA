/*---
description: v8 mjsunit/regress/regress-crbug-357052.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2014 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function f() {
  var str = "";
  for (var i = 0; i < 30; i++) {
    str += "abcdefgh12345678" + str;
  }
  return str;
}
assertThrows(f);

;__ce.end(undefined);
