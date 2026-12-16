const fs = require("fs");

const roomsConfig = [
  { roomKey: "room1", roomNo: 1, roomLabel: "ห้อง 1", total: 87 },
  { roomKey: "room2", roomNo: 2, roomLabel: "ห้อง 2", total: 85 },
  { roomKey: "room3", roomNo: 3, roomLabel: "ห้อง 3", total: 105 },
  { roomKey: "room4", roomNo: 4, roomLabel: "ห้อง 4", total: 110 }
];

const pages = [];

for (const cfg of roomsConfig) {
  for (let seq = 1; seq <= cfg.total; seq++) {
    const codeNo = String(seq).padStart(3, "0");
    pages.push({
      pageNumber: pages.length + 1,
      roomKey: cfg.roomKey,
      roomNo: cfg.roomNo,
      roomLabel: cfg.roomLabel,
      seqNo: seq,
      codeNo: codeNo,
      displayNo: String(seq),
      hasProfile: false,
      name: "",
      nickname: "",
      photo: "",
      note: ""
    });
  }
}

fs.writeFileSync("pages-all-rooms.json", JSON.stringify(pages, null, 2), "utf8");
console.log(`สร้างหน้าเตรียมพร้อมครบทุกห้องสำเร็จ: รวมทั้งหมด ${pages.length} หน้า`);