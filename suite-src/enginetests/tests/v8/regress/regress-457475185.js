/*---
description: v8 mjsunit/regress/regress-457475185.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var re = /(?:abc\x7fd|abc\x80e)fghijklmnopq/i;
assertEquals(['abc\x7fdfghijklmnopq'], re.exec("abc\x7fdfghijklmnopq"));
assertEquals(['aBc\x80efghijklmnopq'], re.exec("aBc\x80efghijklmnopq"));

;__ce.end(undefined);
