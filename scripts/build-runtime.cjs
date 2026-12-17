// Preserve the canonical classic-script order; generate stable cache groups for the public HTML.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('vm');
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const boundaryFiles=['guided-foundations.js','cloud-course-map.js','infra-knowledge.js','research-driven-lessons.js','collective-contract-lessons.js'];
const standalone=['reading-comfort.js','site-search.js','app.js'];
const REGEX_KW=new Set(['return','case','throw','typeof','void','delete','in','of','instanceof','new','yield','await','else','do']);
function compactClassicMember(src){
 let out='',i=0,n=src.length,lineStart=true,prevNonWs='',prevWord='';
 const tplDepth=[],canRegex=()=>!prevNonWs||'({[=,:;!&|?+-*~^%<>'.includes(prevNonWs)||REGEX_KW.has(prevWord);
 while(i<n){
  if(lineStart&&tplDepth.length===0){
   let j=i;while(j<n&&(src[j]===' '||src[j]==='\t'))j++;
   if(j<n&&src[j]==='/'&&src[j+1]==='/'){j+=2;while(j<n&&src[j]!=='\n')j++;if(j<n&&src[j]==='\n')j++;i=j;continue;}
   if(j<n&&(src[j]==='\n'||src[j]==='\r')){i=j+1;continue;}
   i=j;lineStart=false;if(i>=n)break;
  }
  const c=src[i],c2=src[i+1];
  if(c==='\n'){out+='\n';i++;lineStart=true;continue;}
  lineStart=false;
  if(c==='/'&&c2==='*'){i+=2;while(i<n&&!(src[i]==='*'&&src[i+1]==='/'))i++;i+=2;out+=' ';continue;}
  if(c==='/'&&c2==='/'){i+=2;while(i<n&&src[i]!=='\n')i++;continue;}
  if(c==='"'||c==="'"){
   const q=c;out+=c;i++;
   while(i<n){const ch=src[i];out+=ch;i++;if(ch==='\\'){if(i<n){out+=src[i];i++;}}else if(ch===q)break;}
   prevNonWs=q;prevWord='';continue;
  }
  if(c==='/'&&canRegex()){
   out+=c;i++;let inCls=false;
   while(i<n){const ch=src[i];if(ch==='\n')break;out+=ch;i++;if(ch==='\\'){if(i<n){out+=src[i];i++;}continue;}if(ch==='[')inCls=true;else if(ch===']')inCls=false;else if(ch==='/'&&!inCls)break;}
   prevNonWs='/';prevWord='';continue;
  }
  if(c==='`'){
   out+=c;i++;
   while(i<n){const ch=src[i];if(ch==='\\'){out+=ch;i++;if(i<n){out+=src[i];i++;}continue;}if(ch==='`'){out+=ch;i++;prevNonWs='`';prevWord='';break;}if(ch==='$'&&src[i+1]==='{'){out+='${';i+=2;tplDepth.push(1);prevNonWs='{';prevWord='';break;}out+=ch;i++;}
   continue;
  }
  if(tplDepth.length>0){
   if(c==='{'){tplDepth[tplDepth.length-1]++;out+=c;i++;prevNonWs='{';prevWord='';continue;}
   if(c==='}'){
    tplDepth[tplDepth.length-1]--;out+=c;i++;
    if(tplDepth[tplDepth.length-1]===0){
     tplDepth.pop();
     while(i<n){const ch=src[i];if(ch==='\\'){out+=ch;i++;if(i<n){out+=src[i];i++;}continue;}if(ch==='`'){out+=ch;i++;prevNonWs='`';prevWord='';break;}if(ch==='$'&&src[i+1]==='{'){out+='${';i+=2;tplDepth.push(1);prevNonWs='{';prevWord='';break;}out+=ch;i++;}
    }else{prevNonWs='}';prevWord='';}
    continue;
   }
  }
  if(/[A-Za-z0-9_$]/.test(c)){
   let w=c;out+=c;i++;
   while(i<n&&/[A-Za-z0-9_$]/.test(src[i])){w+=src[i];out+=src[i];i++;}
   prevWord=w;prevNonWs=w[w.length-1];continue;
  }
  out+=c;if(c!==' '&&c!=='\t'&&c!=='\r'){prevNonWs=c;prevWord='';}
  i++;
 }
 return out.trim();
}
function runtimePlan(shell,read){
 const sources=[...shell.matchAll(/<script defer src="([^"?]+)"\s*><\/script>/g)].map(m=>m[1]);
 if(new Set(sources).size!==sources.length)throw Error('Duplicate canonical scripts');
 if(sources.slice(-standalone.length).join('|')!==standalone.join('|'))throw Error('Keep reader, search and app as the final standalone scripts');
 const content=sources.slice(0,-standalone.length),groups=[],declared=new Map();let pending=[],boundary=0;
 for(const name of content){
  const source=read(name);
  if(/^\s*(?:(?:\/\/[^\n]*\n|\/\*[\s\S]*?\*\/)\s*)*(['"])use strict\1/.test(source))throw Error(name+': per-file strict directive must remain a separate script');
  for(const[,functionName]of source.matchAll(/^function\s+([\w$]+)\s*\(/gm)){if(declared.has(functionName))throw Error('Review cross-file function hoisting: '+functionName);declared.set(functionName,name);}
  pending.push({file:name,source,sha256:hash(source),bytes:Buffer.byteLength(source)});
  if(name===boundaryFiles[boundary]){groups.push(pending);pending=[];boundary++;}
 }
 if(boundary!==boundaryFiles.length)throw Error('Canonical runtime boundary missing or reordered');
 if(pending.length)groups.push(pending);
 const bundles=groups.map((members,i)=>{
  const file='runtime-'+String(i+1).padStart(2,'0')+'.js';
  const source='/* Generated classic scripts */\n'+members.map(m=>';\n'+compactClassicMember(m.source)+'\n').join('');
  new vm.Script(source,{filename:file});
  return {file,source,sha256:hash(source),bytes:Buffer.byteLength(source),sources:members.map(({source,...m})=>m)};
 });
 const publicFiles=[...bundles.map(b=>b.file),...standalone];
 let first=true;
 const publicShell=shell.replace(/<script defer src="([^"?]+)"\s*><\/script>/g,()=>{
  if(!first)return '';first=false;return publicFiles.map(file=>'<script defer src="'+file+'"></script>').join('');
 });
 return {bundles,publicFiles,shell:publicShell,manifest:{format:1,canonical_script_count:sources.length,public_script_count:publicFiles.length,bundles:bundles.map(({source,...b})=>b),standalone:standalone.map(file=>({file,sha256:hash(read(file)),bytes:Buffer.byteLength(read(file))}))}};
}
function buildRuntime(shell,dist){
 const plan=runtimePlan(shell,file=>fs.readFileSync(path.join(dist,file),'utf8'));
 for(const bundle of plan.bundles)fs.writeFileSync(path.join(dist,bundle.file),bundle.source);
 fs.writeFileSync(path.join(dist,'runtime-manifest.json'),JSON.stringify(plan.manifest,null,2)+'\n');
 return plan;
}
module.exports={runtimePlan,buildRuntime};
