/*---
description: lumen tests::jit_scheduler_epoch_rechecks_role_identity_and_task_shape_after_long_direct_chain
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'scheduler role epoch: ' + message;
        }
        function directRole(scheduler, link, ordinal) {
          var task, id;
          if ((ordinal % 3) === 0) {
            task = new DeviceTask(scheduler);
            id = ID_DEVICE_A;
          } else if ((ordinal % 3) === 1) {
            task = new HandlerTask(scheduler);
            id = ID_HANDLER_A;
          } else {
            task = new WorkerTask(scheduler, ID_HANDLER_A, 17);
            id = ID_WORKER;
          }
          var tcb = new TaskControlBlock(link, id, 1, null, task);
          tcb.state = STATE_RUNNING;
          return [tcb, task];
        }

        // The first 1040 active-null roles are completely direct, crossing the 1024-transition
        // continuation budget. The next TCB has a task accessor and mutates its own shape while
        // being read; no role fact from the earlier epoch may bypass that source-level get.
        var scheduler = new Scheduler(), tcbs = new Array(1100);
        var tasks = new Array(1100), link = null;
        for (var n = 1099; n >= 0; n--) {
          var pair = directRole(scheduler, link, n);
          tcbs[n] = pair[0];
          tasks[n] = pair[1];
          link = pair[0];
        }
        var accessorIndex = 1040, accessorTcb = tcbs[accessorIndex];
        var accessorTask = tasks[accessorIndex], taskGets = 0;
        var getterState = -1, getterId = -1, getterWasCurrent = false;
        Object.defineProperty(accessorTcb, 'task', {
          configurable: true,
          get: function() {
            taskGets++;
            getterState = this.state;
            getterId = scheduler.currentId;
            getterWasCurrent = scheduler.currentTcb === this;
            this.afterTaskRead = 101;
            return accessorTask;
          }
        });

        // Worker and Handler have identical own layouts, so a later Worker on a distinct
        // prototype is a precise role-prototype guard. Its replacement must run once through
        // ordinary dispatch without affecting the normal roles that follow it.
        var prototypeIndex = 1043, prototypeTcb = tcbs[prototypeIndex];
        var prototypeTask = tasks[prototypeIndex];
        check(prototypeTask instanceof WorkerTask, 'prototype fixture role');
        var alternate = Object.create(WorkerTask.prototype);
        var prototypeHits = 0, prototypeState = -1, prototypeId = -1;
        var prototypeSawNull = false, prototypeWasCurrent = false;
        alternate.run = function(packet) {
          prototypeHits++;
          prototypeState = prototypeTcb.state;
          prototypeId = scheduler.currentId;
          prototypeSawNull = packet === null;
          prototypeWasCurrent = scheduler.currentTcb === prototypeTcb;
          return WorkerTask.prototype.run.call(this, packet);
        };
        Object.setPrototypeOf(prototypeTask, alternate);

        scheduler.list = tcbs[0];
        scheduler.schedule();
        check(taskGets === 1 && getterState === STATE_RUNNING &&
              getterId === accessorTcb.id && getterWasCurrent,
              'post-epoch task getter source order');
        check(accessorTcb.afterTaskRead === 101 &&
              accessorTcb.state === STATE_SUSPENDED,
              'post-epoch task shape mutation');
        check(prototypeHits === 1 && prototypeState === STATE_RUNNING &&
              prototypeId === ID_WORKER && prototypeSawNull && prototypeWasCurrent,
              'post-epoch alternate prototype once');
        check(prototypeTask.v1 === ID_HANDLER_A && prototypeTask.v2 === 17 &&
              prototypeTcb.state === STATE_SUSPENDED,
              'post-epoch Worker result');

        var suspended = 0;
        for (var n = 0; n < tcbs.length; n++) {
          if (tcbs[n].state === STATE_SUSPENDED) suspended++;
        }
        check(suspended === tcbs.length, 'every mixed role suspended once');
        check(tcbs[1023].link === tcbs[1024] && tcbs[1099].link === null,
              'chain owners retained');
        check(tasks[accessorIndex] === accessorTask &&
              tcbs[prototypeIndex].task === prototypeTask,
              'task owners retained');
        check(scheduler.list === tcbs[0] && scheduler.currentTcb === null &&
              scheduler.currentId === tcbs[1099].id,
              'long session completed');
        'ok'
        
});

;__ce.end(undefined);
