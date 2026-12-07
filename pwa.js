(function(){
'use strict';
const prepare=document.getElementById('offlinePrepare'),remove=document.getElementById('offlineRemove'),install=document.getElementById('installApp'),status=document.getElementById('offlineStatus');
let registration=null,prompt=null,busy=false,snapshot=null;
prepare.disabled=true;
function say(message){status.textContent=message}
function refresh(){prepare.hidden=!registration;remove.hidden=!snapshot;prepare.disabled=busy||!navigator.onLine;remove.disabled=busy;prepare.textContent=snapshot?'Refresh offline copy':'Download for offline use';if(!busy)say(snapshot?'Offline copy saved '+new Date(snapshot.prepared).toLocaleDateString()+' · '+snapshot.assets+' resources. Reconnect and refresh to include new questions.':navigator.onLine?'Offline practice is optional. Download the library before disconnecting.':'No offline copy has been prepared.')}
function ask(action){return new Promise((resolve,reject)=>{const worker=registration?.active;if(!worker){reject(Error('Offline support is not ready.'));return}const channel=new MessageChannel();const timeout=setTimeout(()=>{channel.port1.close();reject(Error('Offline operation timed out. Please check again.'))},180000);channel.port1.onmessage=e=>{if(e.data.progress){const {completed,total}=e.data.progress;say('Downloading offline library: '+completed+' of '+total+' files.');return}clearTimeout(timeout);channel.port1.close();e.data.ok?resolve(e.data.data):reject(Error(e.data.error))};worker.postMessage({action},[channel.port2])})}
async function action(name){if(busy)return;busy=true;refresh();say(name==='prepare'?'Downloading application and question library…':'Removing offline copy…');try{snapshot=await ask(name);busy=false;refresh()}catch(e){busy=false;refresh();say(e.message)}}
prepare.onclick=()=>action('prepare');remove.onclick=()=>{if(confirm('Remove the offline copy? Learning records will remain on this device.'))action('remove')};
window.addEventListener('online',refresh);window.addEventListener('offline',refresh);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;install.hidden=false});
install.onclick=async()=>{if(!prompt)return;const p=prompt;prompt=null;install.hidden=true;try{await p.prompt();await p.userChoice}catch{}};
window.addEventListener('appinstalled',()=>{install.hidden=true;prompt=null});
if(!('serviceWorker' in navigator)||!window.isSecureContext){say('Offline mode requires a supported browser and HTTPS.');return}
navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(async r=>{registration=r;snapshot=await ask('status');refresh()}).catch(()=>say('Offline support is unavailable in this browser.'));
})();
