/*---
description: lumen tests::jit_scheduler_active_idle_stitches_releases_and_replays_late_method_guard
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        // Populate all four task-run call-cache ways and warm IdleTask's second-stage body before
        // compiling the scheduler. The cases below then enter Idle through SchedulerActive with
        // an exact Null packet, rather than calling IdleTask.run directly.
        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active idle stitch: ' + message;
        }
        function oneScheduledIdle(v1, count, id) {
          var scheduler = new Scheduler();
          var idleTask = new IdleTask(scheduler, v1, count);
          var idle = new TaskControlBlock(null, ID_IDLE, 1, null, idleTask);
          idle.state = STATE_RUNNING;

          // release() turns HELD into RUNNING. The higher-priority Device then proves that the
          // returned target was published to Scheduler.currentTcb: it runs once and suspends.
          var target = new TaskControlBlock(
              null, id, 3, null, new DeviceTask(scheduler));
          target.state = STATE_HELD;
          scheduler.blocks[id] = target;
          scheduler.list = idle;
          return {
            scheduler: scheduler,
            idleTask: idleTask,
            idle: idle,
            target: target
          };
        }

        var even = oneScheduledIdle(2, 2, ID_DEVICE_A);
        even.scheduler.schedule();
        check(even.idleTask.count === 1 && even.idleTask.v1 === 1,
              'even release numerics');
        check(even.target.state === STATE_SUSPENDED,
              'even target became current and ran');
        check(even.scheduler.currentId === ID_DEVICE_A &&
              even.scheduler.currentTcb === null && even.scheduler.holdCount === 0,
              'even scheduler continuation');

        var odd = oneScheduledIdle(3, 2, ID_DEVICE_B);
        odd.scheduler.schedule();
        check(odd.idleTask.count === 1 &&
              odd.idleTask.v1 === ((3 >> 1) ^ 0xD008),
              'odd release numerics');
        check(odd.target.state === STATE_SUSPENDED,
              'odd target became current and ran');
        check(odd.scheduler.currentId === ID_DEVICE_B &&
              odd.scheduler.currentTcb === null && odd.scheduler.holdCount === 0,
              'odd scheduler continuation');

        // count==1 cannot use the release transaction: ordinary IdleTask.run decrements to zero,
        // calls holdCurrent, and leaves v1 untouched.
        var finalCase = oneScheduledIdle(9, 1, ID_DEVICE_A);
        finalCase.scheduler.schedule();
        check(finalCase.idleTask.count === 0 && finalCase.idleTask.v1 === 9,
              'final iteration numerics');
        check(finalCase.idle.state === STATE_HELD &&
              finalCase.scheduler.holdCount === 1 &&
              finalCase.target.state === STATE_HELD &&
              finalCase.scheduler.currentTcb === null,
              'final iteration replayed hold');

        // This identity guard is deliberately late in the fused transaction. It must decline
        // before any write; baseline replay then performs count, v1, and mark exactly once.
        var originalMark = TaskControlBlock.prototype.markAsNotHeld;
        var markCalls = 0;
        TaskControlBlock.prototype.markAsNotHeld = function() {
          markCalls++;
          return originalMark.call(this);
        };
        var changedMark = oneScheduledIdle(2, 2, ID_DEVICE_A);
        changedMark.scheduler.schedule();
        TaskControlBlock.prototype.markAsNotHeld = originalMark;
        check(markCalls === 1, 'changed mark method called once');
        check(changedMark.idleTask.count === 1 && changedMark.idleTask.v1 === 1,
              'changed mark replayed Idle writes once');
        check(changedMark.target.state === STATE_SUSPENDED &&
              changedMark.scheduler.currentTcb === null,
              'changed mark replay preserved scheduler result');
        'ok'
        
});

;__ce.end(undefined);
