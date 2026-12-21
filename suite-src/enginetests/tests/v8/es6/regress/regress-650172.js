/*---
description: v8 mjsunit/es6/regress/regress-650172.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var iterator = [].entries().__proto__.__proto__[Symbol.iterator];
print(1/iterator(-1E-300));

;__ce.end(undefined);
