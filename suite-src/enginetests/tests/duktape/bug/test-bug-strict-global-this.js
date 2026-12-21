/*---
description: duk bug/test-bug-strict-global-this.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [onlyStrict]
---*/
/*
 *  If global code is strict it still gets a 'this' binding
 *  (not undefined as in Duktape 0.8.0).  This is apparent from
 *  E5.1 Section 10.4.1.
 */

"use strict";

/*===
object
===*/

print(typeof this);


;__ce.end("object\n");
