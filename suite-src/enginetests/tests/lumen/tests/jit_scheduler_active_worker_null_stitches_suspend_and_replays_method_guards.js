/*---
description: lumen tests::jit_scheduler_active_worker_null_stitches_suspend_and_replays_method_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        // Fill Scheduler's polymorphic task-run profile and trigger its second-stage compile.
        // The custom cases below then reach WorkerTask through SchedulerActive with an exact
        // Null packet, which is the pure bridge to suspendCurrent covered by this regression.
        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active worker stitch: ' + message;
        }
        function oneScheduledWorker() {
          var scheduler = new Scheduler();
          var task = new WorkerTask(scheduler, ID_HANDLER_A, 0);
          var worker = new TaskControlBlock(null, ID_WORKER, 1000, null, task);
          worker.state = STATE_RUNNING;
          scheduler.blocks[ID_WORKER] = worker;
          scheduler.list = worker;
          return { scheduler: scheduler, task: task, worker: worker };
        }
        function checkCompleted(one, label) {
          check(one.worker.state === STATE_SUSPENDED, label + ' suspended');
          check(one.scheduler.currentId === ID_WORKER, label + ' current id');
          check(one.scheduler.currentTcb === null, label + ' completed');
        }

        var direct = oneScheduledWorker();
        direct.scheduler.schedule();
        checkCompleted(direct, 'direct');

        // A changed WorkerTask.run must decline the bridge before touching the TCB. The ordinary
        // call observes STATE_RUNNING and executes exactly once.
        var originalRun = WorkerTask.prototype.run;
        var runHits = 0, runEntryState = -1, runSawNull = false;
        WorkerTask.prototype.run = function(packet) {
          runHits++;
          runEntryState = this.scheduler.currentTcb.state;
          runSawNull = packet === null;
          return originalRun.call(this, packet);
        };
        var changedRun = oneScheduledWorker();
        changedRun.scheduler.schedule();
        WorkerTask.prototype.run = originalRun;
        check(runHits === 1 && runEntryState === STATE_RUNNING && runSawNull,
              'changed run replayed once before effects');
        checkCompleted(changedRun, 'changed run');

        // suspendCurrent is guarded before the shared state transaction. Its replacement must
        // likewise see the untouched state and run once through the canonical call path.
        var originalSuspend = Scheduler.prototype.suspendCurrent;
        var suspendHits = 0, suspendEntryState = -1;
        Scheduler.prototype.suspendCurrent = function() {
          suspendHits++;
          suspendEntryState = this.currentTcb.state;
          return originalSuspend.call(this);
        };
        var changedSuspend = oneScheduledWorker();
        changedSuspend.scheduler.schedule();
        Scheduler.prototype.suspendCurrent = originalSuspend;
        check(suspendHits === 1 && suspendEntryState === STATE_RUNNING,
              'changed suspend replayed once before effects');
        checkCompleted(changedSuspend, 'changed suspend');

        // The nested method guard is deliberately late, but still precedes the state write.
        // Observing STATE_RUNNING here rejects a partial fast update followed by generic replay.
        var originalMark = TaskControlBlock.prototype.markAsSuspended;
        var markHits = 0, markEntryState = -1;
        TaskControlBlock.prototype.markAsSuspended = function() {
          markHits++;
          markEntryState = this.state;
          return originalMark.call(this);
        };
        var changedMark = oneScheduledWorker();
        changedMark.scheduler.schedule();
        TaskControlBlock.prototype.markAsSuspended = originalMark;
        check(markHits === 1 && markEntryState === STATE_RUNNING,
              'changed mark replayed once before effects');
        checkCompleted(changedMark, 'changed mark');
        'ok'
        
});

;__ce.end(undefined);
