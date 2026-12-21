/*---
description: graaljs GR-46048.js
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [noStrict]
---*/
/*
 * Copyright (c) 2023, 2023, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

/**
 * Regression test for an internal error in Array.prototype.shift/splice.
 */



var array = new Array();
array.push("a", "b", "c");
array.shift();
array.shift();
array.splice(0, 0, "d", "e");
assertSameContent(["d", "e", "c"], array);

;__ce.end(undefined);
