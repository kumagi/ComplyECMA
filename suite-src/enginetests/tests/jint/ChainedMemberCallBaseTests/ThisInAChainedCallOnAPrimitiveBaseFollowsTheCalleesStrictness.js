/*---
description: jint ChainedMemberCallBaseTests::ThisInAChainedCallOnAPrimitiveBaseFollowsTheCalleesStrictness
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.defineProperty(String.prototype, 'strictThis', { value: function () { 'use strict'; return this; }, configurable: true });
Object.defineProperty(String.prototype, 'sloppyThis', { value: function () { return this; }, configurable: true });
var o = { s: 'text' };
checkEval([typeof o.s.strictThis(), typeof o.s.sloppyThis(), o.s.strictThis() === 'text', o.s.sloppyThis() instanceof String].join(), "string,object,true,true");

;__ce.end(undefined);
