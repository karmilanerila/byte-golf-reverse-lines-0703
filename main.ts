import {mkdirSync,readdirSync,readFileSync,writeFileSync} from "node:fs";
mkdirSync("/output",{recursive:true});
for(const name of readdirSync("/input")){
const lines=readFileSync("/input/"+name,"utf8").split("\n");
lines.at(-1)||lines.pop();
const out=lines.map(line=>[...line].reverse().join("")).join("\n");
writeFileSync("/output/"+name.replace(".in",".out"),lines.length?out+"\n":"");
}
