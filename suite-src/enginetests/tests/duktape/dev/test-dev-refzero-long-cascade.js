/*---
description: duk dev/test-dev-refzero-long-cascade.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Create a very long refzero cascade.  Ensures that such cascades are
 *  handled without a deep C stack.
 */

/*===
build object
start cascade
end cascade
done
===*/

function test() {
    var obj;
    var i;

    print('build object');
    obj = {};
    for (i = 0; i < 1e7; i++) {
        obj = { ref: obj };
    }

    // On return 'obj' becomes unreachable and is freed.
    print('start cascade');
}

test();
print('end cascade');

print('done');


;__ce.end("build object\nstart cascade\nend cascade\ndone\n");
