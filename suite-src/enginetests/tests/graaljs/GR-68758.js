/*---
description: graaljs GR-68758.js
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [noStrict]
---*/
/*
 * Copyright (c) 2025, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

assertSame('foo', eval("fooStatement\n: 'foo'"));
assertSame('bar', eval("barStatement/**/: 'bar'"));

// Original test-case (used to result in SyntaxError)
function example() {
    return
    {
      key
      :
      'value'
    };
}

;__ce.end(undefined);
