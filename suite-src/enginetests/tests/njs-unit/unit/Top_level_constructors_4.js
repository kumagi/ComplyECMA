/*---
description: njs unit::Top_level_constructors_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = JSON.parse('{"a":2, "b":4, "a":{}}',                    function(k, v) {return undefined;});checkEval(o, "undefined");
});

testCase(1, function () {
var o = JSON.parse('{"a":2, "c":4, "b":"x"}',  function(k, v) {if (k === '' || typeof v === 'number') return v });checkEval(Object.keys(o), "a,c");
});

testCase(2, function () {
var o = JSON.parse('{"a":2, "b":{}}',                    function(k, v) {return k;});checkEval(o+typeof(o), "string");
});

testCase(3, function () {
var o = JSON.parse('["a", "b"]',                    function(k, v) {return v;});checkEval(o, "a,b");
});

testCase(4, function () {
var o = JSON.parse('{"a":[1,{"b":1},3]}',                    function(k, v) {return v;});checkEval(o.a[1].b, "1");
});

testCase(5, function () {
var o = JSON.parse('{"a":[1,2]}',  function(k, v) {if (k === '' || k === 'a') {return v;}});checkEval(o.a, ",");
});

testCase(6, function () {
var o = JSON.parse('{"a":[1,2]}',  function(k, v) {return (k === '' || k === 'a') ? v : v*2});checkEval(o.a, "2,4");
});

testCase(7, function () {
var o = JSON.parse('{"a":2, "b":{"c":["xx"]}}',   function(k, v) {return typeof v === 'number' ? v * 2 : v;});checkEval(o.a+o.b.c[0], "4xx");
});

testCase(8, function () {
var o = JSON.parse('{"aa":{"b":1}, "abb":1, "c":1}',   function(k, v) {return (k === '' || /^a/.test(k)) ? v : undefined;});checkEval(Object.keys(o), "aa,abb");
});

testCase(9, function () {
var o = JSON.parse('{"a":"x"}',   function(k, v) {if (k === 'a') {this.b='y';} return v});checkEval(o.a+o.b, "xy");
});

testCase(10, function () {
var o = JSON.parse('{"a":"x"}',   function(k, v) {return (k === 'a' ? {x:1} : v)});checkEval(o.a.x, "1");
});

testCase(11, function () {
var keys = []; var o = JSON.parse('{"a":2, "b":{"c":"xx"}}',   function(k, v) {keys.push(k); return v;});checkEval(keys, "a,c,b,");
});

testCase(12, function () {
var args = []; var o = JSON.parse('[2,{"a":3}]',   function(k, v) {args.push(k+":"+v); return v;});checkEval(args.join('|'), "0:2|a:3|1:[object Object]|:2,[object Object]");
});

testCase(13, function () {
checkEval(JSON.parse('[0,1,2]', function(k, v) {    if (v == 2) {        return undefined;    }    return v;}), "0,1,");
});

testCase(14, function () {
checkEval(JSON.parse('[0,1,2]', function(k, v) {    if (v == 0) {        Object.defineProperty(this, '0', {value: undefined, enumerable: false});        return undefined;    }    return v;}), ",1,2");
});

;__ce.end(undefined);
