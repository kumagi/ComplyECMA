/*---
description: jint EngineTests::ShouldWriteLargeNumbersUsingBasesWithoutOverflow
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assert'); }
function equal(a, b) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('equal: ' + a + ' and ' + b); }

                // Power-of-2 radices: bit-exact, matches V8/SpiderMonkey output.
                assert((-12345e+30).toString(2) === '-100110000010100111110011100101010111110111100101011010000000000000000000000000000000000000000000000000000000000000');
                assert((-12345e+30).toString(16) === '-260a7ce55f795a000000000000000');
                assert((1e+20).toString(16) === '56bc75e2d63100000');
                assert((1e+20).toString(8) === '12657072742654304000000');

                // Non-power-of-2 radices: previously gave wrong digits (or threw).
                // Jint emits the mathematically exact representation of the stored double,
                // which differs from V8's approximation for these values - both are valid
                // per the 'implementation-approximated' clause of the spec.
                assert((1e+20).toString(3) === '220200020122120112010222022122002000100201');
                assert((1e+20).toString(7) === '344015313561621001452562');
                assert((1e+25).toString(36) === '198exbvshgq9n8mps');
                assert((-12345e+30).toString(5) === '-3214133420230123110000004012030333321240102013132');

                // Small values must still go through the fast (long) path.
                assert((255).toString(16) === 'ff');
                assert((-255).toString(16) === '-ff');
                assert((0).toString(2) === '0');
                assert((1).toString(2) === '1');
                assert((15.1).toString(36) === 'f.3llllllllk');

                // Around the long.MaxValue boundary (2^63 = 9223372036854775808 as double).
                assert((9223372036854775000).toString(16) === '7ffffffffffffc00');
                assert((-9223372036854775000).toString(16) === '-7ffffffffffffc00');
            
;checkEval('ran', "ran");

;__ce.end(undefined);
