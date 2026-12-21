/*---
description: v8 mjsunit/regress/regress-1275096.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-regexp-tier-up

/[\u{0}zPudf\u{d3}-\ud809\udccc]/iu.exec("");  // Don't crash :)

;__ce.end(undefined);
