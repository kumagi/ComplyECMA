/*---
description: go-quickjs TestProxyInvariants
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
Object.keys(new Proxy({}, {ownKeys: () => ["a", "a"]}))
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
Object.keys(new Proxy({}, {ownKeys: () => [1]}))
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
Object.getPrototypeOf(new Proxy({}, {getPrototypeOf: () => 1}))
});
});

testCase(3, function () {
checkThrows("TypeError", function () {
var t = Object.preventExtensions({});
			 Object.getPrototypeOf(new Proxy(t, {getPrototypeOf: () => ({})}))
});
});

testCase(4, function () {
checkThrows("TypeError", function () {
var t = Object.preventExtensions({});
			 Object.setPrototypeOf(new Proxy(t, {setPrototypeOf: () => true}), {})
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
Object.isExtensible(new Proxy({}, {isExtensible: () => false}))
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
Object.preventExtensions(new Proxy({}, {preventExtensions: () => true}))
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
var t = {}; Object.defineProperty(t, "a", {value: 1, configurable: false});
			 Object.getOwnPropertyDescriptor(
			     new Proxy(t, {getOwnPropertyDescriptor: () => undefined}), "a")
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
var t = {}; Object.defineProperty(t, "a", {value: 1, configurable: false});
			 Object.keys(new Proxy(t, {ownKeys: () => []}))
});
});

testCase(9, function () {
checkThrows("TypeError", function () {
var t = {}; Object.defineProperty(t, "a", {value: 1, configurable: false});
			 "a" in new Proxy(t, {has: () => false})
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
var t = {}; Object.defineProperty(t, "a", {value: 1, configurable: false});
			 delete new Proxy(t, {deleteProperty: () => true}).a
});
});

testCase(11, function () {
checkThrows("TypeError", function () {
var t = Object.preventExtensions({});
			 Object.keys(new Proxy(t, {ownKeys: () => ["a"]}))
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
var t = Object.preventExtensions({});
			 Object.defineProperty(new Proxy(t, {defineProperty: () => true}), "x", {value: 1})
});
});

testCase(13, function () {
checkThrows("TypeError", function () {
function T() {} new (new Proxy(T, {construct: () => 1}))()
});
});

testCase(14, function () {
checkThrows("TypeError", function () {
Object.defineProperty(new Proxy({}, {defineProperty: () => false}), "x", {value: 1})
});
});

testCase(15, function () {
checkThrows("TypeError", function () {
Object.keys(new Proxy({}, {ownKeys: 1}))
});
});

testCase(16, function () {
checkThrows("TypeError", function () {
var r = Proxy.revocable({}, {}); r.revoke(); Object.keys(r.proxy)
});
});

;__ce.end(undefined);
