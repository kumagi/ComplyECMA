// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

await import('./harmony-modules-skip-async-error-parent-dynamic_FIXTURE.js');
import('./harmony-modules-skip-async-error-parent_FIXTURE.js').catch(() => {});
