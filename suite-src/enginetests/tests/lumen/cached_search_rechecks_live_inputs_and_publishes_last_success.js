/*---
description: lumen cached_search_rechecks_live_inputs_and_publishes_last_success
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw Error('assertion failed'); }
             function run() { 
        var words = ['a1', 'a22', 'miss', 'a333', 'miss'], re = /a(\d+)/;
        function scan(n) {
            for (var i = 0; i < n; i++) re.exec(words[i]);
        }
        for (var k = 0; k < 80; k++) {
            /(reset)/.exec('reset');
            scan(5);
            assert(RegExp.$1 === '333' && RegExp.input === 'a333');
        }
        scan(3);
        assert(RegExp.$1 === '22');
        words[3] = 'miss';
        words[1] += '7';
        scan(5);
        assert(RegExp.$1 === '227');
        re = /m(iss)/;
        scan(5);
        assert(RegExp.$1 === 'iss');
        words = ['x','y','z','x','y'];
        for (var k = 0; k < 3; k++) {
            /(keep)/.exec('keep');
            scan(5);
            assert(RegExp.$1 === 'keep');
        }
        var hits = 0;
        words[0] = 'miss';
        Object.defineProperty(words, '4', {get() {
            hits++;
            assert(RegExp.$1 === 'iss');
            throw 19;
        }});
        try { scan(5); throw 20 } catch (e) { assert(e === 19) }
        assert(hits === 1);
         } run(); checkEval('passed', "passed");

;__ce.end(undefined);
