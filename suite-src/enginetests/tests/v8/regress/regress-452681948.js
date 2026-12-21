/*---
description: v8 mjsunit/regress/regress-452681948.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const __v_55 = /* NumberMutator: Replaced 32768 with 32767 */32767;
const __v_56 = 'a'.repeat(__v_55);
const __v_57 = new RegExp(`(?<=(?:${__v_56})*)b`);
try { __v_57.exec(); } catch {}

;__ce.end(undefined);
