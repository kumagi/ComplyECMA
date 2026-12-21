/*---
description: v8 mjsunit/regress/regress-1243989.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//
// Flags: --stack-size=100

function f(x) {
  new x.Uint16Array();
  function h(y) { /[\cA]/; }
}
let i = 0;
function g() {
  try { g(); } catch (e) {}
  if (i++ > 200) return;  // The original error was at i == 116.
  f();
}
f(this);
g();

;__ce.end(undefined);
