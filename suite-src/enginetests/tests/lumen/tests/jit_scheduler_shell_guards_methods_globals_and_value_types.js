/*---
description: lumen tests::jit_scheduler_shell_guards_methods_globals_and_value_types
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var HELD=4,SUSPENDED=2;
             function Tcb(link,state,id){this.link=link;this.state=state;this.id=id}
             var originalHeld=Tcb.prototype.held=function(){return (this.state&HELD)!=0||(this.state==SUSPENDED)};
             function Scheduler(list){this.list=list;this.current=null;this.seen=0}
             Scheduler.prototype.schedule=function(){
               this.current=this.list;
               while(this.current!=null){
                 if(this.current.held())this.current=this.current.link;
                 else{this.seen=this.current.id;this.current=null}
               }
               return this.seen
             };
             function warmSchedule(s,n){var out=0;for(var i=0;i<n;i++)out=s.schedule();return out}
             var active=new Tcb(null,0,7),held=new Tcb(active,4,3),s=new Scheduler(held);
             var warm=warmSchedule(s,600);
             Tcb.prototype.held=function(){return false};
             s.list=held;var methodChanged=s.schedule();
             Tcb.prototype.held=originalHeld;HELD=0;
             s.list=held;var globalChanged=s.schedule();
             HELD=4;held.state='4';
             s.list=held;var stateChanged=s.schedule();
             held.state=4;Object.setPrototypeOf(held,{held:function(){return false}});
             s.list=held;var protoChanged=s.schedule();
             checkEval([warm,methodChanged,globalChanged,stateChanged,protoChanged,s.current===null].join('|'), "7|3|3|7|3|true");

;__ce.end(undefined);
