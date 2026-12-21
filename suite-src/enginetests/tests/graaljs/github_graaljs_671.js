/*---
description: graaljs github_graaljs_671.js
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [noStrict]
---*/
/*
 * Copyright (c) 2022, 2026, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

// Tests the order of operations when SuperPropertyReference is deleted,
// as reported by https://github.com/oracle/graaljs/issues/671



// Original test-case
assertThrows(function() {
    class C { static x = delete super[0()]; }
}, TypeError);

var toPropertyKeyInvoked = false;
var toPropertyKeyReporter = {
    toString() {
        toPropertyKeyInvoked = true;
        return 'key';
    }
};

// ToPropertyKey(key) should not be evaluated before ReferenceError is thrown
assertThrows(function() {
    class C { static x = delete super[toPropertyKeyReporter]; }
}, ReferenceError);
assertFalse(toPropertyKeyInvoked);

;__ce.end(undefined);
