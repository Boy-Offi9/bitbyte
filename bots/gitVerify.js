import {
  fs,
  os,
} from "../modules/module.js";
  
import path,{ dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
var __dirname = dirname(fileURLToPath(import.meta.url));

export function checkGitRemote(url){
  if(!url || typeof url !== "string"){
    return false;
  }

  var probe = spawnSync("git",["ls-remote", url, "HEAD"],{ stdio: "ignore", timeout: 10000 });

  return probe.status === 0;
}

export function needsRefresh(entry, now = Date.now()){
  var last = entry?.lastLive;

  if(typeof last !== "number" && typeof last !== "string"){
    return true;
  }

  return (parseInt(last) + 604800000) <= Number(now);
}

export default async function verifyReachability(){  
try{
   var pre_arg = null;
  var shouldCommit = false;
/*
   each user git verification;
*/
   var bot_file_path = path.join(__dirname,".","auto_bots.json");
   var bot_home_path = path.join(os.homedir(), ".bytebin");
  /*write to file if the file is not yet created or has been revoked manually*/
  //be moved in future
  
   if(!fs.existsSync(bot_home_path)){
     fs.writeFileSync(bot_home_path,"",{
       recursive:true
     });
   };
  
   var readObj = await (fs.promises
  .readFile(bot_home_path, "utf8")
  .then(JSON.parse)
  .catch(async() =>fs.promises.readFile(bot_file_path,"utf8").then(JSON.parse).catch((e)=> console.log(e))))
process.exit();
    console.log(readObj);
  if(!readObj){
    throw new Error("an important json file missing from directory, reinstall program");
    //fallback, miracle happen;
     return { 
       ok:false, 
       reason:"both json file missing from directory"
     };
  };

   
   var pre_js_arr = readObj.slice();

   if(!fs.existsSync(bot_home_path)){
     fs.writeFileSync(bot_home_path,"");
  }

  /*run process if dir available;*/ 
   for await(var arg of readObj){
      
    var pre_arg = arg;
    var isPast = needsRefresh(pre_arg);
      
    /*console.log((((typeof arg?.lastLive) !== "number") || isPast));*/
         
    if(isPast){
       shouldCommit = true;
        
      pre_arg.lastLive = Date.now();    
      pre_arg.isLive = checkGitRemote(pre_arg?.url);
/*
      updated entries replace their copy in the array;
*/
      //console.log(pre_js_arr);
      
   };
      
      
};
   
if(shouldCommit){ fs.writeFileSync(bot_home_path,JSON.stringify(pre_js_arr,null,2));
           //console.log("hiii");  
                  
                  return {
                     ok:true, 
                     commited: true, 
                     timestamp: Date.now(),
                     filePath: String(bot_home_path)
                  }
   }
   else{
      return {
                     ok:true, 
                     commited: false, 
                     timestamp: Date.now(),
                     filePath: String(bot_home_path)
                  }
   }
}catch(e){
   
   console.error(e);
   
  return { 
    ok:false, 
    reason:e 
  }; 
}

   

}
