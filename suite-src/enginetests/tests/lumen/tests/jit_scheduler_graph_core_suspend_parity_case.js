/*---
description: lumen tests::jit_scheduler_graph_core_suspend_parity_case
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'graph core suspend: ' + message;
        }
        function addSix(scheduler) {
          scheduler.addIdleTask(ID_IDLE, 0, null, 1);
          scheduler.addWorkerTask(ID_WORKER, 1000, null);
          scheduler.addHandlerTask(ID_HANDLER_A, 2000, null);
          scheduler.addHandlerTask(ID_HANDLER_B, 3000, null);
          scheduler.addDeviceTask(ID_DEVICE_A, 4000, null);
          scheduler.addDeviceTask(ID_DEVICE_B, 5000, null);
          for (var id = 0; id < NUMBER_OF_IDS; id++)
            scheduler.blocks[id].state = STATE_HELD;
        }

        // One graph session reaches every CORE-backed null suspend consumer in link order:
        // Device A -> held Handler B -> Handler A -> Worker -> held Idle.
        var scheduler = new Scheduler();
        addSix(scheduler);
        var device = scheduler.blocks[ID_DEVICE_A];
        var handler = scheduler.blocks[ID_HANDLER_A];
        var worker = scheduler.blocks[ID_WORKER];
        device.state = STATE_RUNNING;
        handler.state = STATE_RUNNING;
        worker.state = STATE_RUNNING;
        scheduler.list = device;

        scheduler.schedule();

        check(device.state === STATE_SUSPENDED, 'Device suspended');
        check(handler.state === STATE_SUSPENDED, 'Handler suspended');
        check(worker.state === STATE_SUSPENDED, 'Worker suspended');
        check(scheduler.currentId === ID_WORKER && scheduler.currentTcb === null,
              'scheduler completion');
        check(device.task.scheduler === scheduler &&
              handler.task.scheduler === scheduler &&
              worker.task.scheduler === scheduler,
              'task scheduler owners');
        check(device.link === scheduler.blocks[ID_HANDLER_B] &&
              handler.link === worker && worker.link === scheduler.blocks[ID_IDLE],
              'canonical links retained');

        [device.state, handler.state, worker.state, scheduler.currentId,
         scheduler.currentTcb === null, device.task.v1 === null,
         handler.task.v1 === null && handler.task.v2 === null].join('|')
        
});

;__ce.end(undefined);
