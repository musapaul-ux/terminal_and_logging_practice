// ========================================
// PROGRAM 9: Error Handler
// ========================================

console.log("====== PROGRAM 9: Error Handler ======");
function program9_errorHandler() {
  const red = "\x1b[31m";
  const yellow = "\x1b[33m";
  const bold = "\x1b[1m";
  const reset = "\x1b[0m";

  function errorHandler(errorType, message, details){
    console.log(`${red}${bold}EEROR: ${reset} ${errorType}`);
    console.log|(`${yellow}Message: ${reset} ${message}`);

    if(details){ 
        console.log(`${yellow}Details:${reset} ${details}`);
    }
  }

  errorHandler("TypeError", "Cannot read property 'name' of undefined", "Line 42");
  errorHandler("ConnectionError", "Failed to connect to database", "Timeout after 5000ms");
}

program9_errorHandler();