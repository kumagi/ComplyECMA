/*---
description: jit basic/bug1232269.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function f() {
    for (var i=0; i<100; i++) {
	var obj = {data: {id:1}};
    }
    Object.defineProperty(obj, "id", {
	configurable: true,
	enumerable: false,
	get: function() {
	    return this.data.id;
	}
    });
    return obj.id;
}
assertEq(f(), 1);

function f2() {
    for (var i=0; i<100; i++) {
        var obj = {data: {id:1}};
    }
    Object.defineProperty(obj, "id", {
        configurable: true,
        enumerable: false,
        get: function() { return this.data.id; },
        set: function(v) { this.data.id = v; }
    });
    obj.id = 3;
    return obj.id;
}
assertEq(f2(), 3);

;__ce.end(undefined);
