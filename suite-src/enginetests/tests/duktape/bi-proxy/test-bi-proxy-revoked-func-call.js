/*---
description: duk bi-proxy/test-bi-proxy-revoked-func-call.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
call
NaN
revoke
revoked
call
TypeError
revoke again
revoked
call
TypeError
done
===*/

var P = Proxy.revocable(Math.cos, {});
var F = P.proxy;

try {
    print('call');
    print(F());
} catch (e) {
    print(e.name);
}

print('revoke');
P.revoke();
print('revoked');

try {
    print('call');
    print(F());
} catch (e) {
    print(e.name);
    //print(e.stack);
}

print('revoke again');  // nop
P.revoke();
print('revoked');

try {
    print('call');
    print(F());
} catch (e) {
    print(e.name);
    //print(e.stack);
}

print('done');


;__ce.end("call\nNaN\nrevoke\nrevoked\ncall\nTypeError\nrevoke again\nrevoked\ncall\nTypeError\ndone\n");
