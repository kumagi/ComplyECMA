/*---
description: v8 mjsunit/regress/regress-v8-13097.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertTrue(/^a[^a]$/u.test("a\u{1F310}"));
assertTrue(/^a[^a]$/u.test("a\u{1F310}"));

;__ce.end(undefined);
