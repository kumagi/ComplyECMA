/*---
description: v8 mjsunit/es6/regress-invalid-lhs-validate-expression.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Expression errors inside an invalid assignment or count-operation LHS
// must be validated before reporting or rewriting the invalid reference.

assertThrows(
    () => eval("+({a = 42}) = 1"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("+{a = 42} = 1"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("++{a = 42}"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({a = 42}++)"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({a = 42}.f() &&= 1)"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("({a = 42}.f`` = 1)"),
    SyntaxError,
    "Invalid shorthand property initializer");
assertThrows(
    () => eval("[{a = 42}.f() = 1] = []"),
    SyntaxError,
    "Invalid shorthand property initializer");

;__ce.end(undefined);
