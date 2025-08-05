function typeConsole(type = "log") {
  let message = `Đây là type: ${type}`;
  
  if (typeof console[type] === "function") {
    console[type](message);
  } else {
    console.log(`Type "${type}" không hợp lệ.`);
  }
}

typeConsole();          
typeConsole("error");   
typeConsole("info");   
typeConsole("warn");    
typeConsole("abc");  
