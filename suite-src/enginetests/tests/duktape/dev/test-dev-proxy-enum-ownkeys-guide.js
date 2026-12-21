/*---
description: duk dev/test-dev-proxy-enum-ownkeys-guide.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Proxy enum/ownKeys example in guide.
 */

/*===
ownKeys trap
foo
bar
ownKeys trap
foo,bar
ownKeys trap
foo,bar
===*/

var target = {
    foo: 1,
    bar: 2,
    _quux: 3,
    _baz: 4
};

var proxy = new Proxy(target, {
    // Obsoleted trap.
    enumerate: function (targ) {
        print('enumerate trap');
        return Object.getOwnPropertyNames(targ)
                     .filter(function (v) { return v[0] !== '_'; });
    },

    ownKeys: function (targ) {
        // this binding: handler table
        // targ: underlying plain object (= target, above)

        print('ownKeys trap');
        return Object.getOwnPropertyNames(targ)
                     .filter(function (v) { return v[0] !== '_'; });
    }
});

function test() {
    for (var k in proxy) {
        print(k);  // prints 'foo' and 'bar'
    }
}
test();

print(Object.keys(proxy));                 // prints 'foo,bar'
print(Object.getOwnPropertyNames(proxy));  // prints 'foo,bar'


;__ce.end("ownKeys trap\nfoo\nbar\nownKeys trap\nfoo,bar\nownKeys trap\nfoo,bar\n");
