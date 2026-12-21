/*---
description: duk bi-proxy/test-bi-proxy-set-inherit.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
set
object {"name":"handler"}
object {"name":"target"}
string "foo"
number 123
object {"name":"target"}
123
set
object {"name":"handler"}
object {"name":"target"}
string "foo"
number 123
object {"name":"child"}
123
set
object {"name":"handler"}
object {"name":"target"}
string "10"
number 123
object {"name":"target"}
123
set
object {"name":"handler"}
object {"name":"target"}
string "10"
number 123
object {"name":"child"}
123
===*/

function test() {
    var P = new Proxy({ name: 'target' }, {
        set: function (a,b,c,d) {
            'use strict';
            print('set');
            print(typeof this, JSON.stringify(this));
            print(typeof a, JSON.stringify(a));
            print(typeof b, JSON.stringify(b));
            print(typeof c, JSON.stringify(c));
            print(typeof d, JSON.stringify(d));
        },
        name: 'handler'
    });
    var O = Object.create(P, { name: { value: 'child', enumerable: true } });
    print(P.foo = 123);
    print(O.foo = 123);
    print(P[10] = 123);
    print(O[10] = 123);
}

test();


;__ce.end("set\nobject {\"name\":\"handler\"}\nobject {\"name\":\"target\"}\nstring \"foo\"\nnumber 123\nobject {\"name\":\"target\"}\n123\nset\nobject {\"name\":\"handler\"}\nobject {\"name\":\"target\"}\nstring \"foo\"\nnumber 123\nobject {\"name\":\"child\"}\n123\nset\nobject {\"name\":\"handler\"}\nobject {\"name\":\"target\"}\nstring \"10\"\nnumber 123\nobject {\"name\":\"target\"}\n123\nset\nobject {\"name\":\"handler\"}\nobject {\"name\":\"target\"}\nstring \"10\"\nnumber 123\nobject {\"name\":\"child\"}\n123\n");
