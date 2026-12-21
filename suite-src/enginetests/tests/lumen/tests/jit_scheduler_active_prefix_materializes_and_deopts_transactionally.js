/*---
description: lumen tests::jit_scheduler_active_prefix_materializes_and_deopts_transactionally
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var HELD=4,SUSPENDED=2,SR=3,RUNNING=0,RUNNABLE=1;
             function Task(){this.last=99}
             Task.prototype.run=function(packet){this.last=packet==null?-1:packet.id;return null};
             function Tcb(link,state,queue,task,id){
               this.link=link;this.state=state;this.queue=queue;this.task=task;this.id=id
             }
             Tcb.prototype.held=function(){return (this.state&HELD)!=0||(this.state==SUSPENDED)};
             var originalRun=Tcb.prototype.run=function(){
               if(this.state==SR){
                 var packet=this.queue;this.queue=packet.link;
                 if(this.queue==null)this.state=RUNNING;else this.state=RUNNABLE
               }else packet=null;
               return this.task.run(packet)
             };
             function Scheduler(list){this.list=list;this.current=null;this.currentId=-1}
             Scheduler.prototype.schedule=function(){
               this.current=this.list;
               while(this.current!=null){
                 if(this.current.held())this.current=this.current.link;
                 else{this.currentId=this.current.id;this.current=this.current.run()}
               }
             };
             function hot(s,t,p,tail,n){
               for(var i=0;i<n;i++){p.link=(i&1)?null:tail;t.state=SR;t.queue=p;s.schedule()}
             }
             var task=new Task(),p={link:null,id:5},tail={link:null,id:7};
             var t=new Tcb(null,SR,p,task,42),gate=new Tcb(t,HELD,null,task,9);
             var s=new Scheduler(gate);hot(s,t,p,tail,600);
             var warm=[task.last,t.state,s.currentId,s.current===null];
             p.link=tail;t.state=SR;t.queue=p;s.schedule();
             var objectLink=[t.queue===tail,t.state,task.last];
             p.link=p;t.state=SR;t.queue=p;s.schedule();
             var selfLink=[t.queue===p,t.state,task.last];
             p.link=undefined;t.state=SR;t.queue=p;s.schedule();
             var undefinedLink=[t.queue===undefined,t.state,task.last];
             var dda=$262.IsHTMLDDA;p.link=dda;t.state=SR;t.queue=p;s.schedule();
             var ddaLink=[t.queue===dda,t.state,task.last];
             p.link=null;SR=99;t.state=3;t.queue=p;s.schedule();
             var globalChanged=[task.last,t.state];
             SR=3;Tcb.prototype.run=function(){this.state=77;return null};
             t.state=SR;t.queue=p;s.schedule();var methodChanged=t.state;
             Tcb.prototype.run=originalRun;var gets=0,sets=0,stored=1;
             Object.defineProperty(t,'queue',{get(){gets++;return p},set(v){sets++;stored=v},configurable:true});
             t.state=SR;p.link=null;s.schedule();
             checkEval([warm,objectLink,selfLink,undefinedLink,ddaLink,globalChanged,methodChanged,
              gets,sets,stored===null,t.state,task.last].flat().join('|'), "5|0|42|true|true|1|5|true|1|5|true|0|5|true|0|5|-1|3|77|2|1|true|1|5");

;__ce.end(undefined);
