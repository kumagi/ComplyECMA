/*---
description: v8 mjsunit/regress/regress-438523582.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const bodyLength = 32768;
const body = 'a'.repeat(bodyLength);
const regex = new RegExp(`(?<=(?:${body})*)b`);
assertThrows(() => regex.exec());

;__ce.end(undefined);
