const commands = {
  menu: "Daftar Perintah:\n.ping\n.rules\n.info\n.owner\n.groupinfo",
  ping: "Pong! Bot aktif.",
  rules: "Patuhi peraturan grup dan hormati sesama anggota.",
  info: "Nama: Nuvora\nVersi: 1.0.0",
  owner: "Hubungi admin bot.",
  groupinfo: "Informasi grup tersedia."
};

function handleMessage(message) {
  const command = message.trim().toLowerCase().replace(".", "");

  return commands[command] || null;
}

console.log("NUVORA assistant siap!");
console.log(handleMessage(".menu"));
