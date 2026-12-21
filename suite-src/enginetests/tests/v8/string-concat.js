/*---
description: v8 mjsunit/string-concat.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function Stringified(toString) {
  var valueOf = "-" + toString + "-";
  return {
    toString: function() { return toString; },
    valueOf: function() { return valueOf; }
  };
}

assertEquals("a.b.", "a.".concat(Stringified("b.")));
assertEquals("a.b.c.", "a.".concat(Stringified("b."), Stringified("c.")));

;__ce.end(undefined);
