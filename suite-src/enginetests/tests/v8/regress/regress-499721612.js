/*---
description: v8 mjsunit/regress/regress-499721612.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var pre = "(?:(?:" + "a".repeat(5460) + "){2}){3}";
var src = pre + "(?:b{100}|c{100})d";
var re = new RegExp(src);

var s = "a".repeat(65536);
assertNull(re.exec(s));

;__ce.end(undefined);
