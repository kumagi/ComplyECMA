/*---
description: jit basic/primitiveProto.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function fna() {}
fna.prototype = undefined;
new fna;

function fnb() {}
fnb.prototype = null;
new fnb;

function fnc() {}
fnc.prototype = 3;
new fnc;

function fnd() {}
fnd.prototype = true;
new fnd;

function fne() {}
fne.prototype = "foo";
new fne;

function fnf() {}
fnf.prototype = /foo/;
new fnf;

;__ce.end(undefined);
