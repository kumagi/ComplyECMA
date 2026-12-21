/*---
description: duk dev/test-dev-eval-call-apply.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Use eval() indirectly with call() or apply().
 */

/*===
apply
hello from eval!
call
hello from eval!
bind
hello from eval!
===*/

function test() {
    var code = 'print("hello from eval!");';
    var f;

    print('apply');
    eval.apply(this, [ code ]);

    print('call');
    eval.call(this, code);

    /* Also test indirect use of eval through bind() */
    print('bind');
    f = eval.bind(this, code);
    f();
}

test();


;__ce.end("apply\nhello from eval!\ncall\nhello from eval!\nbind\nhello from eval!\n");
