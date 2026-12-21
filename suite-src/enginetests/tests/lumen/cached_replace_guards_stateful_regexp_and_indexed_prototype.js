/*---
description: lumen cached_replace_guards_stateful_regexp_and_indexed_prototype
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw Error('assertion failed'); }
             function run() { 
        var words = ['x1','x22','x3','-'], re = /x(\d+)/g;
        function replace() {
            for (var i = 0; i < 4; i++) words[i].replace(re, '');
        }
        for (var k = 0; k < 70; k++) {
            re.lastIndex = 5;
            replace();
            assert(re.lastIndex === 0 && RegExp.$1 === '3');
        }
        var hits = 0;
        delete words[3];
        var proto = Object.create(Array.prototype);
        Object.defineProperty(proto, '3', {get() {
            hits++;
            assert(re.lastIndex === 0);
            return 'x42';
        }});
        Object.setPrototypeOf(words, proto);
        replace();
        assert(hits === 1 && RegExp.$1 === '42');
        words = ['x1','x22','x3','-'];
        replace();
        Object.defineProperty(re, 'lastIndex', {writable:false});
        try { replace(); throw 20 } catch(e) { assert(e instanceof TypeError) }
         } run(); checkEval('passed', "passed");

;__ce.end(undefined);
