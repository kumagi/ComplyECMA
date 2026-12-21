/*---
description: v8 mjsunit/harmony/regress/regress-379888466.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --js-staging

var using;

if (true) {
    using = () => { return 42; };
}

;__ce.end(undefined);
