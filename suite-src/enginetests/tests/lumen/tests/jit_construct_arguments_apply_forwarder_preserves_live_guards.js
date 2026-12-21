/*---
description: lumen tests::jit_construct_arguments_apply_forwarder_preserves_live_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function Wrapper(){this.initialize.apply(this,arguments);}
             function init(a,b){this.sum=a+b;this.argc=arguments.length;return {replace:true};}
             Wrapper.prototype.initialize=init;
             var value;
             for(var i=0;i<600;i++) value=new Wrapper(i,2);
             var out=[value.sum,value.argc,value.replace===undefined];

             var overrideCalls=0;
             init.apply=function(recv,list){
               overrideCalls++;
               recv.sum=list[0]*list[1];
               recv.argc=list.length;
               return {replace:true};
             };
             value=new Wrapper(3,4);
             out.push(value.sum,value.argc,overrideCalls,value.replace===undefined);
             delete init.apply;

             var applyGets=0;
             Object.defineProperty(init,'apply',{
               configurable:true,
               get:function(){applyGets++;return Function.prototype.apply;}
             });
             value=new Wrapper(5,6);
             out.push(value.sum,applyGets);
             delete init.apply;

             var initializeGets=0;
             Object.defineProperty(Wrapper.prototype,'initialize',{
               configurable:true,
               get:function(){initializeGets++;return init;}
             });
             value=new Wrapper(7,8);
             out.push(value.sum,initializeGets);

             Object.defineProperty(Wrapper.prototype,'initialize',{
               configurable:true,
               get:function(){initializeGets++;throw new Error('getter');}
             });
             try{new Wrapper(1,2);}catch(e){out.push(e.message,initializeGets);}
             checkEval(out.join(':'), "601:2:true:12:2:1:true:11:1:15:1:getter:2");

;__ce.end(undefined);
