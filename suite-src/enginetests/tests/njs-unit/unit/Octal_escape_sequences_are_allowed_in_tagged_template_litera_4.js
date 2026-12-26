/*---
description: njs unit::Octal_escape_sequences_are_allowed_in_tagged_template_litera_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(x,y) {return {args:arguments,length:arguments.length}};var nf = Function.prototype.bind.call(f, {}, 'a', 'b');var o = new nf();checkEval([o.length, o.args[0]], "2,a");
});

testCase(1, function () {
function f(x,y) {return {args:arguments,length:arguments.length}};var nf = Function.prototype.bind.call(f, {});var o = new nf('a', 'b');checkEval([o.length, o.args[0]], "2,a");
});

testCase(2, function () {
var f = function(a,b) { this.a = a; this.b = b; };f.prototype.X = 'X';var bf = f.bind(null, 1,2);var o = new bf(); checkEval([Object.keys(o), o.X,(o instanceof f) && (o instanceof bf),bf.prototype], "a,b,X,true,");
});

testCase(3, function () {
var bArray = Array.bind(null, 10,16); checkEval(bArray(), "10,16");
});

testCase(4, function () {
var bArray = Array.bind(null, 10,16); checkEval(new bArray(), "10,16");
});

testCase(5, function () {
var bArray = Array.bind(null, 10); checkEval(new bArray(16), "10,16");
});

testCase(6, function () {
function f(x,y) {return {args:arguments,length:arguments.length}};var bf = f.bind({}, 'a'); var bbf = bf.bind({},'b'); var o = bbf('c');checkEval([o.args[0], o.args[2], o.length], "a,c,3");
});

testCase(7, function () {
var s = { toString: function() { return '123' } };var a = 'abc'; checkEval(a.concat('абв', s), "abcабв123");
});

testCase(8, function () {
var r = /^\x80$/; checkEval(r.source + r.source.length, "^\\x80$6");
});

testCase(9, function () {
var r = /^\\x80$/; checkEval(r.source + r.source.length, "^\\\\x80$7");
});

testCase(10, function () {
checkThrows("RangeError", function () {
var s = 'x'.repeat(2**10).repeat(2**14);var a = Array(200).fill(s);String.prototype.concat.apply(s, a.slice(1))
});
});

;__ce.end(undefined);
