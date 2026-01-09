// ===========================================
// PROGRAM 11: Loading Animation
//===========================================

console.log("====== PROGRAM 11: Loading Animation ======");

 async function loadingAnimation(){
    const cyan = '\x1b[36m';
    const reset = '\x1b[0m';

     const frames = [' ', '', ' ', ' ', '', ' ', ' ', ' ', ' ', ''];
     let i = 0;

     console.log("Loading Animation demo:");

     const interval = setInterval(() => {
        process.stdout.write(`\r${cyan}${frames[i]}${reset} loading....`);
        i = (i + 1)%frames.length; 
     },100);

     setTimeout(() => {
        clearInterval(interval);
        process.stdout.write(`\r✓ Complete!       \n`);
    }, 3000);

 }

loadingAnimation();