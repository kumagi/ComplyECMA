/*---
description: lumen tests::jit_scheduler_graph_core_epoch_rebuilds_task_identities_across_calls
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'graph core identity refill: ' + message;
        }
        function addSix(scheduler) {
          scheduler.addIdleTask(ID_IDLE, 0, null, 1);
          scheduler.addWorkerTask(ID_WORKER, 1000, null);
          scheduler.addHandlerTask(ID_HANDLER_A, 2000, null);
          scheduler.addHandlerTask(ID_HANDLER_B, 3000, null);
          scheduler.addDeviceTask(ID_DEVICE_A, 4000, null);
          scheduler.addDeviceTask(ID_DEVICE_B, 5000, null);
        }
        function newTask(scheduler, id, n) {
          if (id === ID_WORKER)
            return new WorkerTask(scheduler, ID_HANDLER_A, n + 11);
          if (id === ID_HANDLER_A)
            return new HandlerTask(scheduler);
          return new DeviceTask(scheduler);
        }

        var scheduler = new Scheduler();
        addSix(scheduler);
        var roles = [ID_WORKER, ID_HANDLER_A, ID_DEVICE_A];

        // Every call ends the old bounded session. Same-layout replacement records/tasks must be
        // rediscovered on the next call; stale raw frame identities must neither retain nor touch
        // the detached objects.
        for (var n = 0; n < 48; n++) {
          for (var j = 0; j < NUMBER_OF_IDS; j++)
            scheduler.blocks[j].state = STATE_HELD;

          var id = roles[n % roles.length];
          var old = scheduler.blocks[id];
          var oldTask = old.task;
          var predecessor = scheduler.blocks[id + 1];
          var task = newTask(scheduler, id, n);
          var fresh = new TaskControlBlock(
              old.link, id, old.priority, null, task);
          fresh.state = STATE_RUNNING;

          check(Object.keys(fresh).join('|') === Object.keys(old).join('|') &&
                Object.getPrototypeOf(fresh) === Object.getPrototypeOf(old),
                'same-layout TCB ' + n);
          check(Object.keys(task).join('|') === Object.keys(oldTask).join('|') &&
                Object.getPrototypeOf(task) === Object.getPrototypeOf(oldTask),
                'same-layout task ' + n);

          predecessor.link = fresh;
          scheduler.blocks[id] = fresh;
          scheduler.list = fresh;
          scheduler.schedule();

          check(fresh.state === STATE_SUSPENDED &&
                scheduler.currentId === id && scheduler.currentTcb === null,
                'fresh record result ' + n);
          check(scheduler.blocks[id] === fresh && predecessor.link === fresh &&
                fresh.task === task && task.scheduler === scheduler,
                'fresh identities published ' + n);
          check(old.state === STATE_HELD && old.task === oldTask &&
                oldTask.scheduler === scheduler,
                'detached identities untouched ' + n);
        }
        'ok'
        
});

;__ce.end(undefined);
