/*---
description: v8 mjsunit/regress/regress-585775.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var pattern = /foo/;
assertEquals(pattern, pattern.compile(pattern));

;__ce.end(undefined);
