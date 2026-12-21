/*---
description: v8 mjsunit/regress/regress-v8-12421-no-lazy-feedback.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js, v8-regress-regress-v8-12421.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation

d8.file.execute('test/mjsunit/regress/regress-v8-12421.js');

;__ce.end(undefined);
