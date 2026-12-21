// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import './harmony-modules-skip-async-error-parent-static1_FIXTURE.js';
import './harmony-modules-skip-async-error-parent-static2_FIXTURE.js';

await {};

throw new Error('aaa');
