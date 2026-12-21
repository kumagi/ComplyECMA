/*---
description: rhino es6/generator-method.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
(function generatorAsShortHandMethod() {
	const o = {
		h() {},
		*g() {
			yield 1;
			yield 2;
		}
	};

	const iter = o.g();

	let next = iter.next();
	assertEquals(1, next.value);
	assertEquals(false, next.done);

	next = iter.next();
	assertEquals(2, next.value);
	assertEquals(false, next.done);

	next = iter.next();
	assertEquals(undefined, next.value);
	assertEquals(true, next.done);
})();

"success";

;__ce.end(undefined);
