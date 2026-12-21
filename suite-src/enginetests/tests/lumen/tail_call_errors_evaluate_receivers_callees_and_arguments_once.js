/*---
description: lumen tail_call_errors_evaluate_receivers_callees_and_arguments_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
'use strict';
function assert(x) { if (!x) throw new Error('assertion'); }

        let log = '';
        function nil() { log += 'r'; return null; }
        function bad() { log += 'c'; return 0; }
        function arg() { log += 'a'; return 1; }
        const obj = { get f() { log += 'g'; return 0; } };
        function throws(fn, expected) {
            log = '';
            let threw = false;
            try { fn(); } catch (e) { threw = true; assert(e instanceof TypeError); }
            assert(threw && log === expected);
        }
        throws(() => nil().f(arg()), 'r');
        throws(() => bad()(arg()), 'ca');
        throws(() => obj.f(arg()), 'ga');
        throws(() => nil().f`${arg()}`, 'r');
        throws(() => bad()`${arg()}`, 'ca');
        throws(() => obj.f`${arg()}`, 'ga');
        const sentinel = {};
        function fail() { log += 'a'; throw sentinel; }
        log = '';
        try { (() => bad()(fail()))(); } catch (e) { assert(e === sentinel); }
        assert(log === 'ca');
        log = '';
        try { (() => bad()`${fail()}`)(); } catch (e) { assert(e === sentinel); }
        assert(log === 'ca');
    
checkEval('passed', "passed");

;__ce.end(undefined);
