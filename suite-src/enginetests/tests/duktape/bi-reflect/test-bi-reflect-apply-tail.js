/*---
description: duk bi-reflect/test-bi-reflect-apply-tail.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
0
100000
200000
300000
400000
500000
600000
700000
800000
900000
1000000
done
===*/

function test(count) {
    if ((count % 1e5) == 0) {
        print(count);
    }
    if (count < 1e6) {
        return Reflect.apply(test, null, [ count + 1 ]);
    }
    return 'done';
}

print(test(0));


;__ce.end("0\n100000\n200000\n300000\n400000\n500000\n600000\n700000\n800000\n900000\n1000000\ndone\n");
