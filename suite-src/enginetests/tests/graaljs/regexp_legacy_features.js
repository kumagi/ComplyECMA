/*---
description: graaljs regexp_legacy_features.js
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
 * Test regexp-legacy-features behavior.
 */



class MyRegExp extends RegExp {}

// TypeError: RegExp.prototype.compile cannot be used on subclasses of RegExp.
assertThrows(() => new MyRegExp(/foo/).compile('pattern', ''), TypeError);
assertThrows(() => new MyRegExp('foo').compile('pattern', ''), TypeError);

;__ce.end(undefined);
