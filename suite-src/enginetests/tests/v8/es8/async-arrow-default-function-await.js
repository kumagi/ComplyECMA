/*---
description: v8 mjsunit/es8/async-arrow-default-function-await.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

async(o = (function(await) {})) => 0

;__ce.end(undefined, $DONE);
