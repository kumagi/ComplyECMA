/*---
description: jerry regression-test-issue-1533.js
info: source=jerryscript license=Apache-2.0 rev=b706935
includes: [host.js, jerry.js]
flags: [noStrict]
---*/
// Copyright JS Foundation and other contributors, http://js.foundation
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

var a = [];

for (var i = 0; i < 200; ++i)
  a[i] = 5;

for (var i = 0; i < 200; ++i)
  a[i] = a[i] + 5;

for (var i = 0; i < 200; ++i)
  delete a[i]

a[0] = 5

a = [];

for (var i = 0; i < 200; ++i)
  a[i] = 5;

a.length = 0

for (var i = 0; i < 200; ++i)
  a[i] = 5;

;__ce.end(undefined);
