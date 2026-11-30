let ram = ["junk", "random stuff in ram"];

class RoomNode {
  constructor(id, name, dangerLevel) {
    this.id = id;
    this.name = name;
    this.dangerLevel = dangerLevel; // Heltal mellan -500 och 500
    // Pekare för korridor (Del 1 & 2)
    this.pNext = null;
    this.pPrev = null;
    // Pekare för lönngång / binärt sökträd (Del 3 & 4)
    this.pLeft = null;
    this.pRight = null;
    this.shortcut = null; // Direktkoppling till ett annat rum
  }
}

class DungeonWorld {
  constructor(worldName) {
    this.worldName = worldName;
    this.pHead = null;
    this.pTail = null;
    this.treeRoot = null;
  }

  // Hjälpfunktion för rumsnamn
  generateRoomName() {
    const adj = ["Bloody", "Dark", "Silent", "Cursed", "Forgotten"];
    const noun = ["Hallway", "Niche", "Crypt", "Chamber", "Abyss"];
    const suffix = ["Hopelessness", "Despair", "Shadows", "Doom", "Echoes"];
    const r = (arr) => arr[Math.floor(Math.random() * arr.length)];
    return `A ${r(adj)} ${r(noun)} of ${r(suffix)}`;
  }

  addRoomLast(dangerLevel) {
    ram.push(
      new RoomNode(roomIdCounter++, this.generateRoomName(), dangerLevel),
    ); // create room and add it to ram
    let pNewRoom = ram.length - 1; // get pointer to the newly created room's location in ram

    if (this.pHead === null) {
      // if world is empty: add pointer to created room to both head and tail
      this.pHead = pNewRoom;
      this.pTail = pNewRoom;
    } else {
      // else:
      ram[pNewRoom].pPrev = this.pTail; // point the new rooms prev pointer (pPrev) to the previous tail
      ram[this.pTail].pNext = pNewRoom; // update tail room's next pointer (pNext) to point to the newly created room
      this.pTail = pNewRoom; // update world's tail pointer (pTail) to the newly created room
    }
  }

  generateCorridor(numRooms) {
    for (let i = 0; i < numRooms; i++) {
      this.addRoomLast(Math.floor(Math.random() * 1001) - 500);
    }
  }

  deleteHead() {
    if (this.pHead !== null) {
      if (ram[this.pHead].pNext !== null)
        ram[ram[this.pHead].pNext].pPrev = null;
      this.pHead = ram[this.pHead].pNext;
    } else {
      this.pHead = null;
    }
  }

  deleteTail() {
    if (this.pTail !== null) {
      if (ram[this.pTail].pPrev !== null)
        ram[ram[this.pTail].pPrev].pNext = null;
      ram.pTail = ram[this.pTail].pPrev;
    } else {
      this.pTail = null;
    }
  }

  printCorridor(reverse = false) {
    let currPointer = null;
    if (!reverse) {
      currPointer = this.pHead;
    } else {
      currPointer = this.pTail;
    }
    console.log("\n=== Printing Corridor ===");
    while (true) {
      const temp = ram[currPointer];
      console.log(
        "ID: ",
        temp.id,
        ", Name: ",
        temp.name,
        ", Danger Level: ",
        temp.dangerLevel,
      );
      if (!reverse) {
        currPointer = temp.pNext;
      } else {
        currPointer = temp.pPrev;
      }
      if (currPointer === null) {
        break;
      }
    }
  }

  sortRoomsByDanger() {
    console.log("\nSorting Rooms...");

    let currPointer = this.pHead;
    while (true) {
      const currStale = ram[currPointer];
      if (currStale.pNext === null) {
        break;
      }
      const nextStale = ram[currStale.pNext];
      const p1 = currStale.pPrev;
      const p2 = nextStale.pPrev;
      const p3 = currStale.pNext;
      const p4 = nextStale.pNext;

      if (currStale.dangerLevel > nextStale.dangerLevel) {
        if (p1 !== null) {
          ram[p1].pNext = p3;
        } else {
          this.pHead = p3;
        }
        ram[p3].pNext = p2;
        ram[p2].pNext = p4;

        if (p4 !== null) {
          ram[p4].pPrev = p2;
        } else {
          this.pTail = p2;
        }
        ram[p2].pPrev = p3;
        ram[p3].pPrev = p1;

        currPointer = this.pHead;
      } else {
        currPointer = currStale.pNext;
      }
    }
  }

  createCircularTrap() {
    ram[this.pHead].pPrev = this.pTail;
    ram[this.pTail].pPrev = this.pHead;
  }

  buildCatacombTree() {
    this.treeRoot = this.pHead;
    let pCurrSortNode = ram[this.pHead].pNext;
    let pCurrTreeNode = this.treeRoot;

    while (true) {
      // loops until ecery node is added
      pCurrTreeNode = this.treeRoot;

      while (true) {
        // loops until the node is added
        if (ram[pCurrSortNode].dangerLevel < ram[pCurrTreeNode].dangerLevel) {
          if (ram[pCurrTreeNode].pLeft !== null) {
            pCurrTreeNode = ram[pCurrTreeNode].pLeft;
          } else {
            ram[pCurrTreeNode].pLeft = pCurrSortNode;
            break;
          }
        } else {
          if (ram[pCurrTreeNode].pRight !== null) {
            pCurrTreeNode = ram[pCurrTreeNode].pRight;
          } else {
            ram[pCurrTreeNode].pRight = pCurrSortNode;
            break;
          }
        }
      }

      pCurrSortNode = ram[pCurrSortNode].pNext;
      if (pCurrSortNode === null) {
        break;
      }
    }
  }

  findSafestRoom() {
    let pCurrRoom = this.treeRoot;
    while (true) {
      if (ram[pCurrRoom].pLeft !== null) {
        pCurrRoom = ram[pCurrRoom].pLeft;
      } else {
        return ram[pCurrRoom];
      }
    }
  }
}

roomIdCounter = 0;

// test code starts here
world1 = new DungeonWorld("test");
world1.deleteHead();
world1.deleteTail();
world1.generateCorridor(10);
world1.printCorridor();
// world1.deleteHead();
// world1.deleteTail();
// // world1.sortRoomsByDanger();
// world1.printCorridor();
// world1.deleteHead();
// world1.deleteTail();
// world1.printCorridor(true);
world1.buildCatacombTree();
console.log("\nSafest room: \n", world1.findSafestRoom())
