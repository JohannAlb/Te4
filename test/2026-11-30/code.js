class RoomNode {
  constructor(id, name, dangerLevel) {
    this.id = id;
    this.name = name;
    this.dangerLevel = dangerLevel; // Heltal mellan -500 och 500
    // Pekare för korridor (Del 1 & 2)
    this.next = null;
    this.prev = null;
    // Pekare för lönngång / binärt sökträd (Del 3 & 4)
    this.left = null;
    this.right = null;
    this.shortcut = null; // Direktkoppling till ett annat rum
  }
}

class DungeonWorld {
  constructor(worldName) {
    this.worldName = worldName;
    this.head = null;
    this.tail = null;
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
}
