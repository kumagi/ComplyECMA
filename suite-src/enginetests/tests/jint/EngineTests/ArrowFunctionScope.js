/*---
description: jint EngineTests::ArrowFunctionScope
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assert'); }
function equal(a, b) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('equal: ' + a + ' and ' + b); }

                var bob = {
                    _name: "Bob",
                    _friends: ["Alice"],
                    printFriends() {
                        this._friends.forEach(f => assert(this._name === "Bob" && f === "Alice"))
                    }
                };
                bob.printFriends();
            
;checkEval('ran', "ran");

;__ce.end(undefined);
