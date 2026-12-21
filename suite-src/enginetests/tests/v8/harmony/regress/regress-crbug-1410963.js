/*---
description: v8 mjsunit/harmony/regress/regress-crbug-1410963.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


assertTrue(/[a-cB]/vi.test('b'));
assertTrue(/[a-cB]/vi.test('B'));

;__ce.end(undefined);
