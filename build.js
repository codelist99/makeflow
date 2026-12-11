const fs=require('fs'),path=require('path');
const out=path.resolve(__dirname,'dist');
fs.mkdirSync(out,{recursive:true});
fs.copyFileSync(path.resolve(__dirname,'index.html'),path.join(out,'index.html'));
console.log('Static mirror copied to dist/index.html');
