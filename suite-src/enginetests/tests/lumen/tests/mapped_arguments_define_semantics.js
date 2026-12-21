/*---
description: lumen tests::mapped_arguments_define_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function(a){ Object.defineProperty(arguments,'0',{configurable:false});
             let r = [];
             try { delete arguments[0]; r.push('del-ok'); } catch(e){ r.push(e.constructor.name); }
             r.push(Object.prototype.hasOwnProperty.call(arguments,'0'));
             r.push(Object.getOwnPropertyDescriptor(arguments,'0').configurable);
             for (var x in arguments) r.push('in:'+x);
             arguments[0] = 99; r.push(a);
             return r.join(',');
             })(1)
;
checkEval((function(a){ Object.defineProperty(arguments,'0',{configurable:false});
             var d0 = Object.getOwnPropertyDescriptor(arguments,'0');
             var unlikely = '__val';
             arguments[0] = unlikely;            // isWritable write
             var w = arguments[0] === unlikely;
             arguments[0] = 1;                   // isWritable restore
             try { delete arguments[0]; } catch(e){}
             var own = Object.prototype.hasOwnProperty.call(arguments,'0');
             return d0.configurable + ',' + w + ',' + own;
             })(1), "false,true,true");
checkEval((function(a) {
             Object.defineProperty(arguments, '0', { configurable: false });
             const d = Object.getOwnPropertyDescriptor(arguments, '0');
             a = 2;
             const d2 = Object.getOwnPropertyDescriptor(arguments, '0');
             return d.configurable + ':' + d2.value + ':' + arguments[0];
             })(1), "false:2:2");

;__ce.end(undefined);
