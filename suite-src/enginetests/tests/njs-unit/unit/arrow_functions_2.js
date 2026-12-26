/*---
description: njs unit::arrow_functions_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var f = f => 1; checkEval(f(), "1");
});

testCase(2, function () {
var f = ()=>{}; checkEval(f(), "undefined");
});

testCase(3, function () {
var f = ()=>({}); checkEval(f(), "[object Object]");
});

testCase(4, function () {
var materials = ['Hydrogen', 'Helium', 'Lithium', 'Beryllium'];checkEval(materials.map(material => { return material.length; }), "8,6,7,9");
});

testCase(5, function () {
var materials = ['Hydrogen', 'Helium', 'Lithium', 'Beryllium'];checkEval(materials.map(material => material.length), "8,6,7,9");
});

testCase(6, function () {
var materials = ['Hydrogen', 'Helium', 'Lithium', 'Beryllium'];checkEval(materials.map(material => { material.length }), ",,,");
});

testCase(7, function () {
function f(a, b, c) {a = 1; return () => { return arguments[1]; };};checkEval(f(1, 2, 3)('a', 'b'), "2");
});

testCase(8, function () {
var f = (...c) => { return (function() { return arguments.length; }).bind(null, c); };var x = f(1,'a',false, {}); checkEval(x(), "1");
});

testCase(9, function () {
var f = (...c) => { return (function() { return arguments.length; }).bind(null, c); };var x = f(1,'a',false, {}); checkEval(x(1,2,3), "4");
});

testCase(10, function () {
function Car(){ this.age = 0; (() => { this.age++;})();}checkEval((new Car()).age, "1");
});

;__ce.end(undefined);
