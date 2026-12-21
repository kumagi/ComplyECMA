/*---
description: graaljs intl/plural_rules_to_intl_mathematical_value.js
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [noStrict]
---*/
/*
 * Copyright (c) 2026, 2026, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

/**
 * Checks that Intl.PluralRules.prototype.select[Range] uses ToIntlMathematicalValue.
 */



assertSame('one', new Intl.PluralRules('en').select(1n));
assertSame('one', new Intl.PluralRules('ru').select('1000000000000000000000001'));
assertSame('other', new Intl.PluralRules('en').selectRange(1n, 2n));

;__ce.end(undefined);
