/*---
description: lumen tests::jit_numeric_property_chains_guard_live_values_and_shapes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function below(o, n) { return o.x < n; }
             function same(n) { return this.x === n; }
             var a = { x: 3 }, holder = { x: 5 }, child = Object.create(holder);
             var m = { x: 7, same: same };
             for (var i = 0; i < 500; i++) {
               below(a, 4); below(child, 6); m.same(7);
             }
             var warm = below(a, 4) + ':' + below(child, 6) + ':' + m.same(7);
             a.x = '9';
             var typeChange = below(a, 10);
             var other = { pad: 0, x: 2 };
             var shapeChange = below(other, 3);
             Object.defineProperty(holder, 'x', { get: function () { return 11; } });
             var accessor = below(child, 12);
             m.x = 8;
             var thisMutation = m.same(8);
             var b = new ArrayBuffer(8), d = new DataView(b);
             d.setUint32(0, 0x7ff80000); d.setUint32(4, 1);
             var nan = { x: d.getFloat64(0) };
             var nanResult = below(nan, 99);
             var FLAG = 2;
             function mark() { this.state = this.state | FLAG; return this.state; }
             var state = { state: 1, mark: mark };
             for (var i = 0; i < 500; i++) { state.state = 1; state.mark(); }
             var stored = state.state;
             state.state = '1'; var typeStore = state.mark();
             var seen = 0;
             Object.defineProperty(state, 'state', {
               get: function () { return 1; },
               set: function (v) { seen = v; }, configurable: true
             });
             state.mark();
             checkEval([warm,typeChange,shapeChange,accessor,thisMutation,nanResult,
              stored,typeStore,seen].join('|'), "true:true:true|true|true|true|true|false|3|3|3");

;__ce.end(undefined);
