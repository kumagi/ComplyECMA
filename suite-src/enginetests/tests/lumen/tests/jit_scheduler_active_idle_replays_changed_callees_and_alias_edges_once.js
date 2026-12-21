/*---
description: lumen tests::jit_scheduler_active_idle_replays_changed_callees_and_alias_edges_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        // Seed every Scheduler task-run way and compile the Idle child transaction. Each case
        // below reaches Idle through the scheduler's exact Null-packet active dispatch.
        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active idle replay edges: ' + message;
        }
        function oneScheduledIdle(v1, count, id) {
          var scheduler = new Scheduler();
          var idleTask = new IdleTask(scheduler, v1, count);
          var idle = new TaskControlBlock(null, ID_IDLE, 1, null, idleTask);
          idle.state = STATE_RUNNING;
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
        function checkReleased(one, count, v1, label) {
          check(one.idleTask.count === count && one.idleTask.v1 === v1,
                label + ' Idle writes');
          check(one.target.state === STATE_SUSPENDED,
                label + ' target ran once');
          check(one.scheduler.currentId === one.target.id &&
                one.scheduler.currentTcb === null &&
                one.scheduler.holdCount === 0,
                label + ' scheduler completed');
        }

        // Changing IdleTask.run must decline before count/v1 are touched. Ordinary replay then
        // enters the replacement exactly once with the original values.
        var originalIdleRun = IdleTask.prototype.run;
        var runHits = 0, runCount = -1, runV1 = -1, runSawNull = false;
        IdleTask.prototype.run = function(packet) {
          runHits++;
          runCount = this.count;
          runV1 = this.v1;
          runSawNull = packet === null;
          return originalIdleRun.call(this, packet);
        };
        var changedRun = oneScheduledIdle(2, 2, ID_DEVICE_A);
        changedRun.scheduler.schedule();
        IdleTask.prototype.run = originalIdleRun;
        check(runHits === 1 && runCount === 2 && runV1 === 2 && runSawNull,
              'changed run entered once before writes');
        checkReleased(changedRun, 1, 1, 'changed run');

        // release is called after the source-level count/v1 updates. Its identity guard still
        // has to decline before the fused transaction commits, so replay must expose exactly one
        // already-updated call to the replacement.
        var originalRelease = Scheduler.prototype.release;
        var releaseHits = 0, releaseCount = -1, releaseV1 = -1;
        Scheduler.prototype.release = function(id) {
          releaseHits++;
          releaseCount = this.currentTcb.task.count;
          releaseV1 = this.currentTcb.task.v1;
          return originalRelease.call(this, id);
        };
        var changedRelease = oneScheduledIdle(3, 2, ID_DEVICE_B);
        changedRelease.scheduler.schedule();
        Scheduler.prototype.release = originalRelease;
        check(releaseHits === 1 && releaseCount === 1 &&
              releaseV1 === ((3 >> 1) ^ 0xD008),
              'changed release observed one source-ordered update');
        checkReleased(changedRelease, 1, ((3 >> 1) ^ 0xD008),
                      'changed release');

        // An IdleTask may point at a different, shape-compatible Scheduler. The stitched path
        // cannot substitute the outer scheduler; replay must mutate the foreign block once while
        // the outer loop continues with the returned TCB.
        var wrongScheduler = oneScheduledIdle(2, 2, ID_DEVICE_A);
        var foreign = new Scheduler();
        foreign.currentTcb = wrongScheduler.idle;
        foreign.blocks[ID_DEVICE_A] = wrongScheduler.target;
        wrongScheduler.idleTask.scheduler = foreign;
        wrongScheduler.scheduler.schedule();
        checkReleased(wrongScheduler, 1, 1, 'foreign scheduler');
        check(foreign.currentTcb === wrongScheduler.idle &&
              foreign.holdCount === 0 && foreign.queueCount === 0,
              'foreign scheduler identity preserved');

        // A non-writable currentTcb entry must force replay. The first assignment intentionally
        // fails and schedules Idle a second time. markAsHeld restores writability before the
        // count==0 fallback returns, making the exact two-iteration result observable and finite.
        var nonWritable = oneScheduledIdle(2, 2, ID_DEVICE_A);
        var originalMarkHeld = TaskControlBlock.prototype.markAsHeld;
        var heldHits = 0;
        TaskControlBlock.prototype.markAsHeld = function() {
          if (this === nonWritable.idle) {
            heldHits++;
            Object.defineProperty(nonWritable.scheduler, 'currentTcb', {
              value: nonWritable.scheduler.currentTcb,
              writable: true,
              configurable: true
            });
          }
          return originalMarkHeld.call(this);
        };
        Object.defineProperty(nonWritable.scheduler, 'currentTcb', {
          value: nonWritable.idle,
          writable: false,
          configurable: true
        });
        nonWritable.scheduler.schedule();
        TaskControlBlock.prototype.markAsHeld = originalMarkHeld;
        check(heldHits === 1 && nonWritable.idleTask.count === 0 &&
              nonWritable.idleTask.v1 === 1,
              'non-writable current replayed exactly twice');
        check(nonWritable.idle.state === STATE_HELD &&
              nonWritable.target.state === STATE_RUNNING &&
              nonWritable.scheduler.holdCount === 1 &&
              nonWritable.scheduler.currentId === ID_IDLE &&
              nonWritable.scheduler.currentTcb === null,
              'non-writable current preserved assignment semantics');

        // release(target === current) is legal and returns current. It is not an ownership
        // transfer, so the fused higher-priority path must replay; Idle then reaches hold once.
        var selfTarget = oneScheduledIdle(2, 2, ID_DEVICE_A);
        selfTarget.scheduler.blocks[ID_DEVICE_A] = selfTarget.idle;
        selfTarget.scheduler.schedule();
        check(selfTarget.idleTask.count === 0 && selfTarget.idleTask.v1 === 1,
              'self target Idle writes once per source iteration');
        check(selfTarget.idle.state === STATE_HELD &&
              selfTarget.target.state === STATE_HELD &&
              selfTarget.scheduler.holdCount === 1 &&
              selfTarget.scheduler.currentId === ID_IDLE &&
              selfTarget.scheduler.currentTcb === null,
              'self target replay completed without owner transfer');
        'ok'
        
});

;__ce.end(undefined);
