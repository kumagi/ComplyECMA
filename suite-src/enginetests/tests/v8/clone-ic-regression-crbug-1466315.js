/*---
description: v8 mjsunit/clone-ic-regression-crbug-1466315.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var p = {};
var _ = {__proto__: p};
_ = null;
console.log(p.constructor.name);
a = { ...p};
p.asdf = 22;
a.asdfasdf = 22;

;__ce.end(undefined);
