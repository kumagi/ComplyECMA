/*---
description: duk bi-object/test-bi-object-proto-tostring.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
[object Undefined]
[object Null]
[object Boolean]
[object Boolean]
[object Number]
[object String]
[object Array] proxied: [object Array]
[object Object] proxied: [object Object]
[object Function] proxied: [object Function]
[object RegExp] proxied: [object Object]
[object Date] proxied: [object Object]
[object Error] proxied: [object Object]
[object JSON] proxied: [object JSON]
[object Math] proxied: [object Math]
[object Function] proxied: [object Function]
===*/

function basicTest() {
    function test(v) {
        if ((typeof v === 'object' || typeof v === 'function') && v !== null) {
            print(Object.prototype.toString.call(v), 'proxied:', Object.prototype.toString.call(new Proxy(v, {})));
        } else {
            print(Object.prototype.toString.call(v));
        }
    }

    test(undefined);
    test(null);
    test(true);
    test(false);
    test(123);
    test('foo');
    test([1,2]);
    test({ foo: 1, bar: 2 });
    test(function(){});
    test(/foo/);
    test(new Date());
    test(new Error('foo'));
    test(JSON);
    test(Math);
    test(function f() { var indirect = eval; return indirect('this'); });  // indirect eval -> this=global
}

basicTest();


;__ce.end("[object Undefined]\n[object Null]\n[object Boolean]\n[object Boolean]\n[object Number]\n[object String]\n[object Array] proxied: [object Array]\n[object Object] proxied: [object Object]\n[object Function] proxied: [object Function]\n[object RegExp] proxied: [object Object]\n[object Date] proxied: [object Object]\n[object Error] proxied: [object Object]\n[object JSON] proxied: [object JSON]\n[object Math] proxied: [object Math]\n[object Function] proxied: [object Function]\n");
