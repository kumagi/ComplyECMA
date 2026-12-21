// Copyright 2019 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

if (typeof Function('return this;')().test262 === 'undefined') {
  Function('return this;')().test262 = ['1_dir_a'];
} else {
  Function('return this;')().test262.push('1_dir_a');
}
let m = import('./harmony-modules-skip-1-rqstd-order_FIXTURE.js');
await m;
Function('return this;')().test262.push('1_dir_b');
