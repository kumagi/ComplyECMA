/*---
description: graaljs GR-74770.js
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [noStrict]
---*/
/*
 * Copyright (c) 2026, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

/*
 * Regression test of String constructor evaluation order.
 */



var log = [];

const argument = {
  toString() {
    log.push("toString");
    return "foo";
  }
};

const newTarget = new Proxy(function() {}, {
  get(target, property, receiver) {
    if (property === "prototype") {
      log.push("prototype");
      return String.prototype;
    }
    return Reflect.get(target, property, receiver);
  }
});

Reflect.construct(String, [argument], newTarget);

assertSameContent(["toString", "prototype"], log);

;__ce.end(undefined);
