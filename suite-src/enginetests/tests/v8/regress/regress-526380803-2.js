/*---
description: v8 mjsunit/regress/regress-526380803-2.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function testScopeResolutionInPatternDefault() {
  let [c = class A { field = x; }, x] = [undefined, 42];
  assertEquals(42, new c().field);
}
testScopeResolutionInPatternDefault();

;__ce.end(undefined);
