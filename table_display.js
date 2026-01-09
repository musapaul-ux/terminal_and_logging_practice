// ===========================================
// program.10:Table Display
//===========================================
console.log("\n======= PRAGAM 10:TableDisplay =======\n");

function program10_tableDisplay() {
  const cyan = "\x1b[36m";
  const green = "\x1b[32m";
  const yellow = "\x1b[33m";
  const bold = "\x1b[1m";
  const reset = "\x1b[0m";

  const users = [
    { id: 1, name: "Alice", status: "active" },
    { id: 2, name: "Bob", status: "active" },
    { id: 3, name: "charles", status: "active" },
  ];
  //Header
  console.log(`${cyan}${bold}┌──────┬─────────────┬──────────┐${reset}`);
  console.log(`${cyan}${bold}│  ID  │    Name     │  Status  │${reset}`);
  console.log(`${cyan}${bold}├──────┼─────────────┼──────────┤${reset}`);

  //Rows

  users.forEach((user) => {
    const statusColor = users.status === "active" ? green : yellow;
    console.log(
      `${cyan}${bold}|${reset} ${
        user.id
      }    ${cyan}${bold}|${reset} ${user.name.padEnd(
        11
      )} ${cyan}${bold}|${reset} ${statusColor}${user.status.padEnd(
        8
      )}${reset} ${cyan}${bold}|${reset}`
    );
  });

  // Footer
  console.log(`${cyan}${bold}└──────┴─────────────┴──────────┘${reset}`);
}
program10_tableDisplay();
