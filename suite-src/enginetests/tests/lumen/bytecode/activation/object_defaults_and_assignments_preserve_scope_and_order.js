/*---
description: lumen bytecode::activation::tests::object_defaults_and_assignments_preserve_scope_and_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function make({x = settings.x} = {}, {y = settings.y} = {}) {
                return () => x + y;
            }
            function read(obj) {
                let x, y;
                const result = ({a: x, b: y} = obj);
                return result === obj && x === 3 && y === 4;
            }
            function early(obj) { ({a: x} = obj); let x; }
            function later({x = settings.x} = {}, settings) { return x; }
            function shadow({x = settings.x} = {}) { var settings = {}; return x; }
            function immutable(obj) { const x = 1; ({a: x} = obj); }
            function dynamic(obj) {
                const lookup = () => injected;
                if (lookup() !== 1) throw "outer";
                eval("var injected = 2");
                if (lookup() !== 2) throw "eval";
                with (obj) {
                    if (injected !== 3 || read() !== 3) throw "with";
                    obj[Symbol.unscopables] = {injected: true};
                    if (injected !== 2) throw "unscopables";
                }
            }
            let injected = 1, log = "", seed = 1;
            const settings = {
                get x() { log += "x"; return seed; },
                get y() { log += "y"; return 10; }
            };
            const obj = {
                get a() { log += "a"; return 3; },
                get b() { log += "b"; return 4; }
            };
            for (let i = 1; i <= 40; ++i) {
                dynamic({injected: 3, read() { return this.injected; }});
                log = "";
                seed = i;
                const first = make();
                seed++;
                const second = make({x: 0}, undefined);
                if (first() !== i + 10 || second() !== 10 || log !== "xyy") throw "defaults";
                if (!read(obj) || log !== "xyyab") throw "assignment";
                try { early(obj); throw "early"; } catch (e) {
                    if (!(e instanceof ReferenceError) || log !== "xyyaba") throw e;
                }
                try { later({}, settings); throw "later"; } catch (e) {
                    if (!(e instanceof ReferenceError)) throw e;
                }
                if (shadow() !== seed) throw "shadow";
                try { immutable(obj); throw "const"; } catch (e) {
                    if (!(e instanceof TypeError)) throw e;
                }
                try { read(null); throw "null"; } catch (e) {
                    if (!(e instanceof TypeError)) throw e;
                }
            }
            checkEval("passed", "passed");
        

;__ce.end(undefined);
