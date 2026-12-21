/*---
description: v8 mjsunit/regress/regress-515494863.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let child = 'data:text/javascript,await Promise.resolve();';
let bad_dep = 'data:text/javascript,throw new Error("sync error");';

// parent2 imports child first, bad_dep second
let parent2 = `data:text/javascript,import '${child}'; import '${bad_dep}';`;

// parent1 imports child
let parent1 = `data:text/javascript,import '${child}';`;

import(child);
import(parent2).catch(() => {});
import(parent1);

;__ce.end(undefined, $DONE);
