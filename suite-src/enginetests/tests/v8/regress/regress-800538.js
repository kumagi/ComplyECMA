/*---
description: v8 mjsunit/regress/regress-800538.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

RegExp.prototype.__defineGetter__("global", () => true);
assertEquals("/()/g", /()/.toString());

;__ce.end(undefined);
