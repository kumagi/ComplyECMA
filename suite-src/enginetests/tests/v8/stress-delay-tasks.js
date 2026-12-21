/*---
description: v8 mjsunit/stress-delay-tasks.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --stress-delay-tasks

// This just tests that passing the flag works (see e.g.
// https://crbug.com/375590865). No further code needed.

;__ce.end(undefined);
