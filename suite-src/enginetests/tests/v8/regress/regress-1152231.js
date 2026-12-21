/*---
description: v8 mjsunit/regress/regress-1152231.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2020 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


function ID(x) {
  return x;
}

function f2(v) {
  var p = v.prototype;
  Object.defineProperty(p, undefined, { });
  assertArrayEquals(['constructor', 'a', 'b', 'c', 'd', 'undefined'],
                    Object.getOwnPropertyNames(p));
}

function f22() {
  class class1 {
    a() {
    }
    get [ID('b')]() {
    }
    c() {
    }
    d() {
    }
  }
  f2(class1);
};

f22();

;__ce.end(undefined);
