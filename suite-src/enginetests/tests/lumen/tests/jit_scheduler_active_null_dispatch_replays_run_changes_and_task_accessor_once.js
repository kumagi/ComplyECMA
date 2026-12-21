/*---
description: lumen tests::jit_scheduler_active_null_dispatch_replays_run_changes_and_task_accessor_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active null role guards: ' + message;
        }
        function oneRole(role) {
          var scheduler = new Scheduler(), task, id;
          if (role === 'Device') {
            task = new DeviceTask(scheduler);
            id = ID_DEVICE_A;
          } else if (role === 'Handler') {
            task = new HandlerTask(scheduler);
            id = ID_HANDLER_A;
          } else if (role === 'Idle') {
            task = new IdleTask(scheduler, 29, 1);
            id = ID_IDLE;
          } else {
            task = new WorkerTask(scheduler, ID_HANDLER_A, 19);
            id = ID_WORKER;
          }
          var tcb = new TaskControlBlock(null, id, 2, null, task);
          tcb.state = STATE_RUNNING;
          scheduler.blocks[id] = tcb;
          scheduler.list = tcb;
          return { scheduler: scheduler, task: task, tcb: tcb, id: id, role: role };
        }
        function checkFinished(one, label) {
          var expectedState = one.role === 'Idle' ? STATE_HELD : STATE_SUSPENDED;
          check(one.tcb.state === expectedState, label + ' final state');
          check(one.scheduler.currentId === one.id &&
                one.scheduler.currentTcb === null, label + ' scheduler completion');
          check(one.tcb.task === one.task && one.scheduler.list === one.tcb,
                label + ' owners retained');
          if (one.role === 'Idle') {
            check(one.task.count === 0 && one.scheduler.holdCount === 1,
                  label + ' Idle effects once');
          }
        }
        function changedRun(role, prototype) {
          var one = oneRole(role);
          var original = prototype.run, hits = 0, sawNull = false;
          var entryState = -1, entryId = -1, wasCurrent = false;
          prototype.run = function(packet) {
            hits++;
            sawNull = packet === null;
            entryState = one.tcb.state;
            entryId = one.scheduler.currentId;
            wasCurrent = one.scheduler.currentTcb === one.tcb;
            return original.call(this, packet);
          };
          one.scheduler.schedule();
          prototype.run = original;
          check(hits === 1 && sawNull && entryState === STATE_RUNNING &&
                entryId === one.id && wasCurrent,
                role + ' changed run source order');
          checkFinished(one, role + ' changed run');
        }

        changedRun('Device', DeviceTask.prototype);
        changedRun('Handler', HandlerTask.prototype);
        changedRun('Idle', IdleTask.prototype);
        changedRun('Worker', WorkerTask.prototype);

        // Changing TCB.task into an accessor changes the receiver shape. The generic replay must
        // publish currentId first, invoke the getter once, and tolerate a further shape mutation
        // performed by the getter before dispatching the returned DeviceTask.
        var accessor = oneRole('Device');
        var storedTask = accessor.task, taskGets = 0, getterState = -1;
        var getterId = -1, getterWasCurrent = false;
        Object.defineProperty(accessor.tcb, 'task', {
          configurable: true,
          get: function() {
            taskGets++;
            getterState = this.state;
            getterId = accessor.scheduler.currentId;
            getterWasCurrent = accessor.scheduler.currentTcb === this;
            this.afterTaskRead = 97;
            return storedTask;
          }
        });
        accessor.scheduler.schedule();
        check(taskGets === 1 && getterState === STATE_RUNNING &&
              getterId === ID_DEVICE_A && getterWasCurrent,
              'task accessor source order');
        check(accessor.tcb.afterTaskRead === 97, 'task getter shape mutation');
        check(accessor.tcb.state === STATE_SUSPENDED &&
              accessor.scheduler.currentTcb === null,
              'task accessor completion');
        'ok'
        
});

;__ce.end(undefined);
