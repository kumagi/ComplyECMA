/*---
description: v8 mjsunit/regress/regress-385326426.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertEquals(
    '-1.7774352866479959137616855978032470542052397040225939205262400173577628014729345083522107643115812351e+308',
    (-1.777435286647996e+308).toExponential(100));

;__ce.end(undefined);
