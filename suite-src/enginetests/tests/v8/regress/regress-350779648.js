/*---
description: v8 mjsunit/regress/regress-350779648.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --invoke-weak-callbacks --stress-background-compile
// Flags: --parallel-compile-tasks-for-lazy

function a() {};
function b() {};
function c() {};
function d() {};
function e() {};
function f() {};
function g() {};
function h() {};
function i() {};

;__ce.end(undefined);
