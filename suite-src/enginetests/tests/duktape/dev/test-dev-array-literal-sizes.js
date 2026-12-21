/*---
description: duk dev/test-dev-array-literal-sizes.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Array literals of different sizes
 */

/*===
0
100
200
300
400
500
600
700
800
900
===*/

function makeTestFunction(count) {
    var src = [];
    var i;

    src.push('(function () {');
    src.push('    var arr = [');
    for (i = 0; i < count; i++) {
        src.push('        "val' + i + '",');
    }
    src.push('    ];');
    src.push('    return arr;');
    src.push('})');
    return eval(src.join('\n') + '\n');
}

function test() {
    var i, j, arr, fn;

    for (i = 0; i < 1000; i++) {
        if ((i % 100) == 0) {
            print(i);
        }
        fn = makeTestFunction(i);
        for (j = 0; j < 100; j++) {
            arr = fn();
        }
        if (Object.keys(arr).length !== i) {
            throw new Error('failed for i: ' + i);
        }
    }
}

test();


;__ce.end("0\n100\n200\n300\n400\n500\n600\n700\n800\n900\n");
