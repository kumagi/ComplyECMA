/*---
description: lumen tests::jit_scheduler_generic_exit_invalidates_tcb_role_and_shell_global_epoch
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'scheduler generic epoch: ' + message;
        }
        function directDevice(scheduler, link, id) {
          var task = new DeviceTask(scheduler);
          var tcb = new TaskControlBlock(link, id, 1, null, task);
          tcb.state = STATE_RUNNING;
          return tcb;
        }

        var scheduler = new Scheduler();
        var tail = directDevice(scheduler, null, ID_DEVICE_B);
        var originalTcbRun = TaskControlBlock.prototype.run;
        var originalDeviceRun = DeviceTask.prototype.run;
        var oldSuspended = STATE_SUSPENDED;
        var tcbHits = 0, tcbState = -1, tcbId = -1, tcbWasCurrent = false;
        var deviceHits = 0, deviceState = -1, deviceId = -1;
        var deviceSawNull = false, deviceWasCurrent = false;

        // This task is deliberately outside every exact role. Its call must terminate the direct
        // session before changing a hoisted TCB method, a role method, and the shell's suspended
        // global. The returned Device must observe all three replacements in this iteration.
        var mutator = new TaskControlBlock(tail, ID_WORKER, 1, null, {
          run: function() {
            TaskControlBlock.prototype.run = function() {
              tcbHits++;
              tcbState = this.state;
              tcbId = scheduler.currentId;
              tcbWasCurrent = scheduler.currentTcb === this;
              return originalTcbRun.call(this);
            };
            DeviceTask.prototype.run = function(packet) {
              deviceHits++;
              deviceState = tail.state;
              deviceId = scheduler.currentId;
              deviceSawNull = packet === null;
              deviceWasCurrent = scheduler.currentTcb === tail;
              return originalDeviceRun.call(this, packet);
            };
            STATE_SUSPENDED = 8;
            return tail;
          }
        });
        mutator.state = STATE_RUNNING;
        var head = directDevice(scheduler, mutator, ID_DEVICE_A);
        scheduler.list = head;
        scheduler.schedule();

        TaskControlBlock.prototype.run = originalTcbRun;
        DeviceTask.prototype.run = originalDeviceRun;
        STATE_SUSPENDED = oldSuspended;
        check(head.state === oldSuspended, 'head used pre-mutation global');
        check(tcbHits === 1 && tcbState === STATE_RUNNING &&
              tcbId === ID_DEVICE_B && tcbWasCurrent,
              'changed TCB.run entered once after currentId');
        check(deviceHits === 1 && deviceState === STATE_RUNNING &&
              deviceId === ID_DEVICE_B && deviceSawNull && deviceWasCurrent,
              'changed Device.run entered once after TCB.run');
        check(tail.state === 8, 'tail used changed suspended global');
        check(scheduler.currentId === ID_DEVICE_B && scheduler.currentTcb === null,
              'changed shell global terminated session');
        'ok'
        
});

;__ce.end(undefined);
