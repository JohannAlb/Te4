let ProcessCounter = 0;
const workCapacity = 200;

class Process {
  constructor(name, workload, priority, status) {
    this.id = ProcessCounter++;
    this.name = name;
    this.workload = workload;
    this.priority = priority; // higher is more important
    this.status = status;
  }
}

function FIFO(list) {
  let processList = list;
  let remWorkCap = workCapacity;
  let itteration = 0;

  while (remWorkCap > 0) {
    const workload = processList[itteration].workload;
    if (workload >= remWorkCap) {
      processList[itteration].status = "active";
      processList[itteration].workload -= remWorkCap;
      processList[itteration].status = "wait";
      remWorkCap = 0;
      itteration--;
    } else {
      processList[itteration].status = "active";
      processList[itteration].workload = 0;
      processList[itteration].status = "done";
      remWorkCap -= workload;
    }

    itteration++;
    if (itteration >= processList.length) {
      remWorkCap = 0;
    }
  }
  processList.splice(0, itteration);
}

function LIFO(list) {
  let processList = list;
  let remWorkCap = workCapacity;
  let itteration = 1;

  while (remWorkCap > 0) {
    const workload = processList.at(-itteration).workload;
    if (workload >= remWorkCap) {
      processList.at(-itteration).status = "active";
      processList.at(-itteration).workload -= remWorkCap;
      processList.at(-itteration).status = "wait";
      remWorkCap = 0;
      itteration -= 2;
    } else {
      processList.at(-itteration).status = "active";
      processList.at(-itteration).workload = 0;
      processList.at(-itteration).status = "done";
      remWorkCap -= workload;
    }

    itteration++;
    if (itteration > processList.length) {
      remWorkCap = 0;
    }
  }
  processList.splice(Math.max(0, processList.length - itteration)); // claude fixed an edge case on this line
}

function BAL(list) {
  let processList = list;
  // let remWorkCap = workCapacity;
  let totalPrio = 0;

  processList.forEach((process) => {
    totalPrio += process.priority;
  });

  processList.forEach((process, index) => {
    let allocatedWork = Math.floor(
      (process.priority / totalPrio) * workCapacity,
    );

    if (process.workload >= allocatedWork) {
      process.status = "active";
      process.workload -= allocatedWork;
      process.status = "wait";
    } else {
      process.workload = 0;
      process.status = "done";
      console.log("removed: ", process.name);
      processList.splice(index, 1);
    }
  });
}

let processList1 = [
  new Process("spotify", 50, 3, "wait"),
  new Process("chrome", 80, 4, "wait"),
  new Process("discord", 30, 3, "wait"),
  new Process("vscode", 60, 5, "wait"),
  new Process("steam", 45, 2, "wait"),
  new Process("explorer", 15, 5, "wait"),
  new Process("antivirus", 40, 4, "wait"),
  new Process("slack", 25, 2, "wait"),
  new Process("terminal", 10, 5, "wait"),
  new Process("photoshop", 120, 3, "wait"),
  new Process("unity", 150, 4, "wait"),
  new Process("obs", 70, 3, "wait"),
  new Process("teams", 35, 2, "wait"),
  new Process("node", 20, 4, "wait"),
  new Process("backup", 90, 1, "wait"),
  new Process("printer-spooler", 5, 1, "wait"),
  new Process("minecraft", 110, 3, "wait"),
  new Process("outlook", 30, 2, "wait"),
  new Process("updater", 55, 1, "wait"),
  new Process("notepad", 5, 2, "wait"),
];

const clock = setInterval(() => {
  if (processList1.length > 0) {
    // FIFO(processList1);
    // LIFO(processList1);
    BAL(processList1);
    console.log("\n\n\n");
    console.log(processList1);
  } else {
    console.log("all tasks done");
  }
}, 400);
