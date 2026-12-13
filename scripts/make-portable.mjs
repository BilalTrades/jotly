import {mkdir,copyFile,chmod} from 'node:fs/promises';
const win=process.platform==='win32';
if(!win&&process.platform!=='linux')throw Error('Portable builds are supported on Windows and Linux only.');
const src=win?'src-tauri/target/release/jotly.exe':'src-tauri/target/release/jotly';
const dest=win?'dist-portable/jotly.exe':'dist-portable/jotly';
await mkdir('dist-portable',{recursive:true});
await copyFile(src,dest);
if(!win)await chmod(dest,0o755);
console.log(win
 ?'Portable executable: dist-portable/jotly.exe (requires WebView2; data remains in LOCALAPPDATA).'
 :'Portable executable: dist-portable/jotly (requires the system webkit2gtk runtime; data remains in ~/.local/share/jotly).');
