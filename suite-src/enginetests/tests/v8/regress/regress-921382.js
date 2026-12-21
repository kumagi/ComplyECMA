/*---
description: v8 mjsunit/regress/regress-921382.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertThrows("(d * f * g) * e => 0", SyntaxError)

;__ce.end(undefined);
