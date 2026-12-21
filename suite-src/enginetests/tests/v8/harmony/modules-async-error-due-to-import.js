/*---
description: v8 mjsunit/harmony/modules-async-error-due-to-import.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertThrowsAsync(
    import('./harmony-modules-skip-async-errors-due-to-import-entry_FIXTURE.js'), Error);

;__ce.end(undefined, $DONE);
