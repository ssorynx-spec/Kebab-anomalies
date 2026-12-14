const {app,BrowserWindow,Menu,globalShortcut}=require('electron');const path=require('path');
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
function create(){const w=new BrowserWindow({width:1280,height:720,minWidth:800,minHeight:450,backgroundColor:'#000000',title:'Kebab Anomalies',icon:path.join(__dirname,'icon.png'),autoHideMenuBar:true,webPreferences:{contextIsolation:true,sandbox:true}});
Menu.setApplicationMenu(null);w.loadFile(path.join(__dirname,'..','game','index.html'));
w.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11'){w.setFullScreen(!w.isFullScreen());e.preventDefault()}});w.setTitle('Kebab Anomalies')}
app.whenReady().then(()=>{create();app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)create()})});
app.on('window-all-closed',()=>app.quit());
