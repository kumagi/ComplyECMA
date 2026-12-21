/*---
description: v8 mjsunit/regress/regress-533049459.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation

Number.prototype.valueOf;
delete Number.prototype.valueOf;
delete Object.prototype.valueOf;
Object.prototype.valueOf = 1.1;

assertEquals('5', JSON.stringify(new Number(5)));

;__ce.end(undefined);
