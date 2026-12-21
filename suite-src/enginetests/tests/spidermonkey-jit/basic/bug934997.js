/*---
description: jit basic/bug934997.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function test1() {
    var BUGNUMBER = '';
    var summary = '';
    var actual = '';
    test(BUGNUMBER);
    function test() {
	try   {
	    (function () { eval("'foo'.b()", arguments) })();
	}  catch(ex)  {
	    actual = ex + '';
	}
    }
    assertEq(actual, 'TypeError: "foo".b is not a function');
}
test1();

function test2() {
    var BUGNUMBER = '';
    var summary = '';
    function g() {
	'use strict';
	try {
	    eval('function foo() { var a, arguments, b;}');
	} catch (x) {
	    return (x instanceof SyntaxError);
	}
    };
    assertEq(g(), true);
}
test2();

;__ce.end(undefined);
