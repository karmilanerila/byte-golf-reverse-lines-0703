import F from'fs'
let i='/input/',f=F.readdirSync(i)[0]
F.writeFileSync('/output/'+f.slice(0,-2)+'out',(''+F.readFileSync(i+f)).replace(/[^\r\n\ufeff]+/g,l=>[...l].reverse().join``))