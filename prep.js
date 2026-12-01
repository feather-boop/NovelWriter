const fs=require('fs');fs.mkdirSync('www',{recursive:true});
let h=fs.readFileSync('src/index.html','utf8');
h=h.replace('<head>','<head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">');
h=h.replace('</head>','<style>'+fs.readFileSync('android.css','utf8')+'</style></head>');
h=h.replace('<script>','<script src="android-api.js"></script>\n<script>');
fs.writeFileSync('www/index.html',h);['android-api.js','icon.png'].forEach(f=>fs.copyFileSync(f,'www/'+f));
