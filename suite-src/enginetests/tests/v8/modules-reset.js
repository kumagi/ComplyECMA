/*---
description: v8 mjsunit/modules-reset.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2020 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import("./mjsunit-modules-skip-reset1_FIXTURE.js").then(
    () => assertUnreachable("must throw"), () => {});
import("./mjsunit-modules-skip-reset3_FIXTURE.js").then(
    () => assertUnreachable("must throw"), () => {});

;__ce.end(undefined, $DONE);
