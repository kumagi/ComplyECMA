/*---
description: jit basic/bug685313.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function foo() {
    function D(){}
    arr = [
	   new (function D   (  ) { 
		   D += '' + foo; 
	       }), 
        new D
	   ];
}
foo();

;__ce.end(undefined);
