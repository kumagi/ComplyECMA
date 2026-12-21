/*---
description: v8 mjsunit/es6/regexp-tolength.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [onlyStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

'use strict';

let regexp = /x/g;

regexp.lastIndex = -1;

assertTrue(regexp.test("axb"));
assertEquals(2, regexp.lastIndex);

regexp.lastIndex = -1;

assertEquals("x", regexp.exec("axb")[0]);
assertEquals(2, regexp.lastIndex);

;__ce.end(undefined);
