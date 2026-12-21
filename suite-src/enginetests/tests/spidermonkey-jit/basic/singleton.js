/*---
description: jit basic/singleton.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

var a = [1,2,3,4];
var b = [{a:0,b:1},{a:0,b:1},{a:0,b:1}];
var c = {a:0,b:4.5};
var d = [1,2,3,true];
var e = {a:0,b:1,c:2};
var f = {a:0,b:1,c:true};

var w = JSON.parse('[1,2,3,4]');
var x = JSON.parse('{"a":0,"b":true,"c":4.5}');
var y = JSON.parse('{"d":true,"b":true,"c":4.5}');
var z = JSON.parse('[{"a":0,"b":1},{"a":0,"b":1},{"a":0,"b":1}]');

;__ce.end(undefined);
