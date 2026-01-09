// ===========================================
// PROGRAM 13: Colored JSON
//===========================================

console.log("======= PROGRAM 13: Colored JSON =======");

function coloredJSON(){
    const blue = '\x1b[34m';
    const green = '\x1b[32m';
    const yellow = '\x1b[33m';
    const magenta = '\x1b[35m';
    const reset = '\x1b[0m';

    data = {
        name : "Alex Musa",
        age: 22,
        isActive: true
    };

    console.log("{");
    console.log(`   ${blue}Name:${reset} ${green}${data.name}${reset}`);
    console.log(`   ${blue}Age:${reset} ${yellow}${data.age}${reset}`);
    console.log(`   ${blue}Is Active:${reset} ${magenta}${data.isActive}${reset}`);
    console.log("}");
}

coloredJSON(); 