// Input: the index owner's PKCS#8 PEM on stdin. The private key never goes into the catalog.
const fs=require('node:fs'), crypto=require('node:crypto'), path=require('node:path');
const seq=Number(process.argv[2]);
if(!Number.isSafeInteger(seq)||seq<1)throw Error('Provide an increasing sequence');
const plugins=JSON.parse(fs.readFileSync(path.join(__dirname,'plugins.json'),'utf8'));
const bytes=Buffer.from(JSON.stringify({Product:'gnsd26/ZephyrGram-Plugins/windows/1',Sequence:seq,Plugins:plugins}));
const key=crypto.createPrivateKey(fs.readFileSync(0));
const signature=crypto.sign(null,bytes,key);
if(!crypto.verify(null,bytes,crypto.createPublicKey(key),signature))throw Error('Invalid signature');
fs.writeFileSync(path.join(__dirname,'desktop-store.json'),JSON.stringify({Payload:bytes.toString('base64'),Signature:signature.toString('base64')})+'\n');
