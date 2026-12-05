// Wandelt const/let in var um (alte iOS-WebKit-Fehler mit Block-Funktionen)
const babel=require('@babel/core');let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{
 process.stdout.write(babel.transformSync(s,{configFile:false,babelrc:false,compact:false,retainLines:true,plugins:['@babel/plugin-transform-block-scoping']}).code)});
