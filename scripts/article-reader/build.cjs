/* Build-time adapter over the site's final VM state. No Git, runtime content replay, or external packages. */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const {buildSearchData,routingGrams,routingBucket,restoreSearchEntry}=require('./search-data.cjs');
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
function compactRuntimePrefix(src){
 let out='',i=0,n=src.length,prevTok='';
 const isId=c=>/[A-Za-z0-9_$]/.test(c);
 function canStartRegex(){
  if(!prevTok||prevTok==='++'||prevTok==='--')return !prevTok;
  if(/^([({\[,;:=?!&|+\-*~^%<>]|=>)$/.test(prevTok))return true;
  return /^(return|throw|case|delete|void|typeof|yield|await|in|instanceof|of|else|do)$/.test(prevTok);
 }
 function scanTemplate(){
  let buf='`';i++;
  while(i<n){
   const c=src[i];
   if(c==='\\'){buf+=src.slice(i,i+2);i+=2;continue;}
   if(c==='`'){buf+='`';i++;return buf;}
   if(c==='$'&&src[i+1]==='{'){
    buf+='${';i+=2;let depth=1,exprStart=i;
    while(i<n&&depth>0){
     const tc=src[i];
     if(tc==='\\'){i+=2;continue;}
     if(tc==="'"||tc==='"'){const q=tc;i++;while(i<n){if(src[i]==='\\')i+=2;else if(src[i]===q){i++;break;}else i++;}continue;}
     if(tc==='`'){buf+=compactRuntimePrefix(src.slice(exprStart,i));buf+=scanTemplate();exprStart=i;continue;}
     if(tc==='/'&&src[i+1]==='/'){while(i<n&&src[i]!=='\n')i++;continue;}
     if(tc==='/'&&src[i+1]==='*'){i+=2;while(i<n&&!(src[i]==='*'&&src[i+1]==='/'))i++;i+=2;continue;}
     if(tc==='{')depth++;else if(tc==='}'){depth--;if(depth===0)break;}
     i++;
    }
    buf+=compactRuntimePrefix(src.slice(exprStart,i))+'}';i++;continue;
   }
   buf+=c;i++;
  }
  return buf;
 }
 while(i<n){
  const c=src[i];
  if(c==='/'&&src[i+1]==='/'){while(i<n&&src[i]!=='\n')i++;continue;}
  if(c==='/'&&src[i+1]==='*'){i+=2;while(i<n&&!(src[i]==='*'&&src[i+1]==='/'))i++;i+=2;if(out&&isId(out[out.length-1])&&i<n&&isId(src[i]))out+=' ';continue;}
  if(c==="'"||c==='"'){const q=c;let s=q;i++;while(i<n){if(src[i]==='\\'){s+=src.slice(i,i+2);i+=2;}else if(src[i]===q){s+=q;i++;break;}else s+=src[i++];}out+=s;prevTok='STR';continue;}
  if(c==='`'){out+=scanTemplate();prevTok='TPL';continue;}
  if(c==='/'&&src[i+1]!=='/'&&src[i+1]!=='*'&&canStartRegex()){let r='/';i++;let inClass=false;while(i<n){if(src[i]==='\\'){r+=src.slice(i,i+2);i+=2;}else if(src[i]==='['){inClass=true;r+='[';i++;}else if(src[i]===']'){inClass=false;r+=']';i++;}else if(src[i]==='/'&&!inClass){r+='/';i++;while(i<n&&/[a-z]/i.test(src[i]))r+=src[i++];break;}else if(src[i]==='\n')break;else r+=src[i++];}out+=r;prevTok='RGX';continue;}
  if(c===' '||c==='\t'||c==='\r'||c==='\n'){
   let hasNl=false;while(i<n&&(src[i]===' '||src[i]==='\t'||src[i]==='\r'||src[i]==='\n')){if(src[i]==='\n')hasNl=true;i++;}
   const prev=out[out.length-1]||'',next=src[i]||'';
   if(!prev||!next)continue;
   if(hasNl){if(!/^[,;({\[?:=*&|]$/.test(prev)&&!(prev==='+'&&prevTok!=='++')&&!/^[)\],;]/.test(next)&&!(prev==='}'&&/^(?:else|catch|finally)\b/.test(src.slice(i,i+8)))&&out[out.length-1]!=='\n')out+='\n';continue;}
   if((isId(prev)&&isId(next))||(prev==='+'&&next==='+')||(prev==='-'&&next==='-')||(prev==='/'&&next==='/'))out+=' ';
   continue;
  }
  if(isId(c)){let w='';while(i<n&&isId(src[i]))w+=src[i++];out+=w;prevTok=w;continue;}
  if((c==='+'&&src[i+1]==='+')||(c==='-'&&src[i+1]==='-')){const op=c+c;out+=op;i+=2;prevTok=op;continue;}
  if(c==='='&&src[i+1]==='>'){out+='=>';i+=2;prevTok='=>';continue;}
  out+=c;prevTok=c;i++;
 }
 return out;
}
const _KW=new Set(['function','return','let','const','var','if','else','for','while','do','switch','case','default','break','continue','try','catch','finally','throw','new','typeof','instanceof','in','of','void','delete','async','await','class','extends','super','this','arguments','true','false','null','undefined','NaN','Infinity','eval','with','yield','static','get','set']);
const _POOL=[...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWX',...'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(c=>'$'+c)];
function minifyFnLocals(src){
 const toks=[];let i=0,n=src.length;
 const isIdS=c=>/[A-Za-z_$]/.test(c),isIdC=c=>/[A-Za-z0-9_$]/.test(c);
 const prevNW=()=>{for(let k=toks.length-1;k>=0;k--)if(toks[k].k!=='ws')return toks[k];return null;};
 const canRgx=()=>{const p=prevNW();if(!p)return true;if(p.k==='punc')return/^(?:[({\[,;:=?!&|+\-*~^%<>]+|=>|\?\.)$/.test(p.v);return p.k==='id'&&/^(return|throw|case|delete|void|typeof|yield|await|in|instanceof|of|else|do)$/.test(p.v);};
 function lexR(endBrace){
  let bD=0;
  while(i<n){
   const c=src[i];
   if(endBrace&&c==='}'&&bD===0)return;
   if(/\s/.test(c)){let s=i;while(i<n&&/\s/.test(src[i]))i++;toks.push({k:'ws',v:src.slice(s,i)});continue;}
   if(c==='/'&&src[i+1]==='/'){let s=i;while(i<n&&src[i]!=='\n')i++;toks.push({k:'ws',v:src.slice(s,i)});continue;}
   if(c==='/'&&src[i+1]==='*'){let s=i;i+=2;while(i<n&&!(src[i]==='*'&&src[i+1]==='/'))i++;i+=2;toks.push({k:'ws',v:src.slice(s,i)});continue;}
   if(c==="'"||c==='"'){let s=i;const q=c;i++;while(i<n){if(src[i]==='\\')i+=2;else if(src[i]===q){i++;break;}else i++;}toks.push({k:'str',v:src.slice(s,i)});continue;}
   if(c==='`'){let s=i;i++;while(i<n){if(src[i]==='\\'){i+=2;continue;}if(src[i]==='`'){i++;toks.push({k:'tpl',v:src.slice(s,i)});break;}if(src[i]==='$'&&src[i+1]==='{'){toks.push({k:'tpl',v:src.slice(s,i)});toks.push({k:'tpl_open',v:'${'});i+=2;lexR(true);toks.push({k:'tpl_close',v:'}'});i++;s=i;}else i++;}continue;}
   if(c==='/'&&canRgx()){let s=i;i++;let ic=false;while(i<n){if(src[i]==='\\')i+=2;else if(src[i]==='['){ic=true;i++;}else if(src[i]===']'){ic=false;i++;}else if(src[i]==='/'&&!ic){i++;while(i<n&&/[a-z]/i.test(src[i]))i++;break;}else if(src[i]==='\n')break;else i++;}toks.push({k:'rgx',v:src.slice(s,i)});continue;}
   if(isIdS(c)){let s=i;while(i<n&&isIdC(src[i]))i++;toks.push({k:'id',v:src.slice(s,i)});continue;}
   if(/[0-9]/.test(c)||(c==='.'&&/[0-9]/.test(src[i+1]||''))){let s=i;if(c==='.')i++;while(i<n&&/[0-9a-fA-FxXoObBeE._]/.test(src[i]))i++;toks.push({k:'num',v:src.slice(s,i)});continue;}
   if(src.slice(i,i+3)==='...'){toks.push({k:'punc',v:'...'});i+=3;continue;}
   if(c==='{')bD++;else if(c==='}')bD--;
   const two=src.slice(i,i+2);
   if(['=>','?.','++','--','==','!=','<=','>=','&&','||','??'].includes(two)){toks.push({k:'punc',v:two});i+=2;continue;}
   toks.push({k:'punc',v:c});i++;
  }
 }
 lexR(false);
 const pI=new Int32Array(toks.length).fill(-1),nI=new Int32Array(toks.length).fill(-1);
 let ls=-1;for(let k=0;k<toks.length;k++){pI[k]=ls;if(toks[k].k!=='ws')ls=k;}
 ls=-1;for(let k=toks.length-1;k>=0;k--){nI[k]=ls;if(toks[k].k!=='ws')ls=k;}
 const scopes=[];
 const matchClose=(oI,op,cl)=>{let d=0;for(let j=oI;j<toks.length;j++){if((toks[j].k==='punc'&&toks[j].v===op)||(op==='{'&&toks[j].k==='tpl_open'))d++;else if((toks[j].k==='punc'&&toks[j].v===cl)||(cl==='}'&&toks[j].k==='tpl_close')){d--;if(d===0)return j;}}return -1;};
 for(let k=0;k<toks.length;k++){
  const t=toks[k];
  if(t.k==='id'&&t.v==='function'){
   let pO=nI[k];if(pO>=0&&toks[pO].k==='id')pO=nI[pO];
   if(pO<0||toks[pO].v!=='(')continue;
   const pC=matchClose(pO,'(',')');if(pC<0)continue;
   const bO=nI[pC];if(bO<0||toks[bO].v!=='{')continue;
   const bC=matchClose(bO,'{','}');if(bC>=0)scopes.push({pO,pC,bO,bC,singleP:false});
  }else if(t.k==='punc'&&t.v==='=>'){
   const bO=nI[k];if(bO<0)continue;
   let bC=-1,exprBody=false;
   if(toks[bO].v==='{'){bC=matchClose(bO,'{','}');}
   else{
    exprBody=true;let d=0;
    for(let j=bO;j<toks.length;j++){
     const tj=toks[j];
     if(d===0&&tj.k==='ws'&&tj.v.includes('\n')){bC=-1;break;}
     if(tj.k==='tpl_open'){d++;continue;}
     if(tj.k==='tpl_close'){d--;if(d<0){bC=j-1;break;}continue;}
     if(tj.k==='punc'){
      if(tj.v==='('||tj.v==='['||tj.v==='{'){d++;continue;}
      if(tj.v===')'||tj.v===']'||tj.v==='}'){d--;if(d<0){bC=j-1;break;}continue;}
      if(d===0&&(tj.v===','||tj.v===';')){bC=j-1;break;}
     }
    }
   }
   if(bC<0)continue;
   const pv=pI[k];if(pv<0)continue;
   if(toks[pv].k==='id'&&!_KW.has(toks[pv].v))scopes.push({pO:pv,pC:pv,bO,bC,singleP:true,exprBody});
   else if(toks[pv].k==='punc'&&toks[pv].v===')'){
    let d=0,pO=-1;for(let j=pv;j>=0;j--){if(toks[j].k==='punc'&&toks[j].v===')')d++;else if(toks[j].k==='punc'&&toks[j].v==='('){d--;if(d===0){pO=j;break;}}}
    if(pO>=0)scopes.push({pO,pC:pv,bO,bC,singleP:false,exprBody});
   }
  }
 }
 scopes.sort((a,b)=>(a.bC-a.pO)-(b.bC-b.pO));
 for(const{pO,pC,bO,bC,singleP,exprBody}of scopes){
   const outC=new Set(),inC=new Map(),forb=new Set(_KW);let bail=false;
   if(singleP){if(toks[pO].v.length>=2)outC.add(toks[pO].v);}
   else{
    let pd=0,ad=0;
    for(let j=pO;j<=pC;j++){
     const tk=toks[j];
     if(tk.k==='punc'){if(tk.v==='('||tk.v==='{')pd++;else if(tk.v===')'||tk.v==='}')pd--;else if(tk.v==='['){pd++;ad++;}else if(tk.v===']'){pd--;ad--;}}
     else if(tk.k==='id'){const pv=toks[pI[j]]?.v,nx=toks[nI[j]]?.v;if(((pd===1&&(pv==='('||pv===','||pv==='...')&&(nx===','||nx===')'||nx==='='))||(pd===2&&ad===1&&(pv==='['||pv===','||pv==='...')&&(nx===','||nx===']'||nx==='=')))&&tk.v.length>=2)outC.add(tk.v);}
    }
   }
   const fBC=oI=>matchClose(oI,'{','}');
   const isFnOpen=idx=>{const pv=pI[idx];if(pv<0)return false;if(toks[pv].v==='=>')return true;if(toks[pv].v!==')')return false;let d=0,p0=-1;for(let q=pv;q>=0;q--){if(toks[q].k==='punc'&&toks[q].v===')')d++;else if(toks[q].k==='punc'&&toks[q].v==='('){d--;if(d===0){p0=q;break;}}}if(p0<0)return false;let bf=pI[p0];if(bf>=0&&toks[bf].k==='id'&&toks[bf].v!=='function')bf=pI[bf];return bf>=0&&toks[bf].v==='function';};
   const isObjOpen=idx=>{const pv=toks[pI[idx]]?.v;return/^(?:let|const|var|return|of|in|[=(\[,:?]|&&|\|\||\?\?)$/.test(pv||'');};
   const stk=[{t:'blk{',idx:bO}];
   const addD=(nm,st,isVar)=>{
    if(nm.length<2)return;
    if(st.some(x=>x.t==='fn{')||(isVar&&st.length>1)){forb.add(nm);return;}
    if(st.length===1){if(inC.has(nm))forb.add(nm);else outC.add(nm);}
    else{
     let enc=st[st.length-1];for(let s=st.length-1;s>=0;s--){if(st[s].t==='blk{'||(st[s].t==='('&&toks[pI[st[s].idx]]?.v==='for')){enc=st[s];break;}}
     if(!enc)return;
     let rS=enc.idx,rE=bC;
     if(enc.t==='blk{')rE=fBC(enc.idx);
     else{let pE=enc.idx,d1=0;for(;pE<=bC;pE++){if(toks[pE].k==='punc'&&toks[pE].v==='(')d1++;else if(toks[pE].k==='punc'&&toks[pE].v===')'){d1--;if(d1===0)break;}}const bF=nI[pE];if(bF>=0&&toks[bF].v==='{')rE=fBC(bF);else{rE=pE;while(rE<bC&&toks[rE].v!==';')rE++;}}
     if(outC.has(nm)||inC.has(nm))forb.add(nm);else inC.set(nm,[rS,rE]);
    }
   };
   for(let j=exprBody?bO:bO+1;j<=(exprBody?bC:bC-1);j++){
    const tk=toks[j];
    if(tk.k==='id'&&(tk.v==='eval'||tk.v==='with')){bail=true;break;}
    if(tk.k==='tpl_open'){stk.push({t:'${',idx:j});continue;}
    if(tk.k==='tpl_close'){stk.pop();continue;}
    if(tk.k==='punc'){if(tk.v==='{')stk.push({t:isFnOpen(j)?'fn{':isObjOpen(j)?'obj{':'blk{',idx:j});else if(tk.v==='('||tk.v==='[')stk.push({t:tk.v,idx:j});else if(tk.v==='}'||tk.v===')'||tk.v===']')stk.pop();continue;}
    if(tk.k!=='id')continue;
    const pvV=toks[pI[j]]?.v,nxV=toks[nI[j]]?.v,top=stk[stk.length-1]?.t;
    if(pvV==='function'||(pvV==='('&&toks[pI[pI[j]]]?.v==='catch')||nxV==='=>'){forb.add(tk.v);continue;}
    if(top==='('&&(pvV==='('||pvV===','||pvV==='...')&&(nxV===','||nxV===')'||nxV==='=')){let d2=1,q=j+1;for(;q<bC&&d2>0;q++){if(toks[q].k==='punc'){if(toks[q].v==='(')d2++;else if(toks[q].v===')')d2--;}}if(d2===0&&toks[nI[q-1]]?.v==='=>'){forb.add(tk.v);continue;}}
    if((pvV==='let'||pvV==='const'||pvV==='var')&&(nxV==='='||nxV==='of'||nxV==='in'||nxV===';'||nxV===',')){
     const isV=pvV==='var';addD(tk.v,stk,isV);
     if(nxV==='='||nxV===','){let d3=0;for(let m=j+1;m<bC;m++){const mt=toks[m];if(mt.k==='tpl_open'){d3++;continue;}if(mt.k==='tpl_close'){d3--;continue;}if(mt.k==='punc'){if(mt.v==='('||mt.v==='['||mt.v==='{'){d3++;continue;}if(mt.v===')'||mt.v===']'||mt.v==='}'){if(d3===0)break;d3--;continue;}if(d3===0&&mt.v===';')break;if(d3===0&&mt.v===','){const nb=nI[m];if(nb>=0&&toks[nb].k==='id'){const af=toks[nI[nb]]?.v;if(af==='='||af===','||af===';')addD(toks[nb].v,stk,isV);}}}}}
     continue;
    }
    if(top==='['&&stk[stk.length-2]&&toks[pI[stk[stk.length-1].idx]]?.v&&/^(?:let|const|var|,)$/.test(toks[pI[stk[stk.length-1].idx]].v)&&(pvV==='['||pvV===','||pvV==='...')&&(nxV===','||nxV===']'||nxV==='=')){
     let kwI=pI[stk[stk.length-1].idx];
     if(toks[kwI]?.v==='let'||toks[kwI]?.v==='const'||toks[kwI]?.v==='var')addD(tk.v,stk.slice(0,-1),toks[kwI].v==='var');
     continue;
    }
    if(top==='obj{'&&(pvV==='{'||pvV===',')&&(nxV===','||nxV==='}'||nxV==='='))forb.add(tk.v);
   }
   if(bail)continue;
   for(const f of forb){outC.delete(f);inC.delete(f);}
   const used=new Set(),cnts=new Map(),st2=[];
   for(let j=pO;j<=bC;j++){
    const tk=toks[j];
    if(tk.k==='tpl_open'){st2.push('${');continue;}if(tk.k==='tpl_close'){st2.pop();continue;}
    if(tk.k==='punc'){if(tk.v==='{')st2.push(isObjOpen(j)?'obj{':'blk{');else if(tk.v==='('||tk.v==='[')st2.push(tk.v);else if(tk.v==='}'||tk.v===')'||tk.v===']')st2.pop();continue;}
    if(tk.k==='id'){
     used.add(tk.v);const pvV=toks[pI[j]]?.v,nxV=toks[nI[j]]?.v;
     if(pvV==='.'||pvV==='?.')continue;
     if(st2[st2.length-1]==='obj{'&&(pvV==='{'||pvV===',')&&(nxV===':'||nxV==='('))continue;
     if(inC.has(tk.v)){const[rS,rE]=inC.get(tk.v);if(j<rS||j>rE){inC.delete(tk.v);cnts.delete(tk.v);continue;}}
     if(outC.has(tk.v)||inC.has(tk.v))cnts.set(tk.v,(cnts.get(tk.v)||0)+1);
    }
   }
   const av=_POOL.filter(nm=>!used.has(nm)&&!_KW.has(nm));
   const srt=[...cnts.entries()].sort((a,b)=>b[1]*(b[0].length-1)-a[1]*(a[0].length-1));
   const mp=new Map();let aI=0;
   for(const[nm,cn]of srt){if(aI>=av.length)break;const tg=av[aI];if(cn*(nm.length-tg.length)>=1){mp.set(nm,tg);aI++;}}
   if(mp.size){
    const st3=[];
    for(let j=pO;j<=bC;j++){
     const tk=toks[j];
     if(tk.k==='tpl_open'){st3.push('${');continue;}if(tk.k==='tpl_close'){st3.pop();continue;}
     if(tk.k==='punc'){if(tk.v==='{')st3.push(isObjOpen(j)?'obj{':'blk{');else if(tk.v==='('||tk.v==='[')st3.push(tk.v);else if(tk.v==='}'||tk.v===')'||tk.v===']')st3.pop();continue;}
     if(tk.k==='id'&&mp.has(tk.v)){
      const pvV=toks[pI[j]]?.v,nxV=toks[nI[j]]?.v;
      if(pvV==='.'||pvV==='?.')continue;
      if(st3[st3.length-1]==='obj{'&&(pvV==='{'||pvV===',')&&(nxV===':'||nxV==='('))continue;
      tk.v=mp.get(tk.v);
     }
    }
   }
 }
 return toks.map(t=>t.v).join('');
}
function buildReader({context,staticReadingVersion,root,readSource,assetDirectory,assetPublicPath='/reader-assets/'}){
 if(!context||!vm.isContext(context))throw Error('Pass the final render-pages VM context');
 if(!/^[a-f0-9]{64}$/.test(staticReadingVersion||''))throw Error('Pass the current staticReadingVersion');
 if(!assetDirectory||!/^\/[A-Za-z0-9_/-]+\/$/.test(assetPublicPath)||assetPublicPath.includes('..'))throw Error('Pass an assetDirectory and canonical root public path');
 readSource=readSource||(file=>fs.readFileSync(path.join(root,file),'utf8'));
 const own=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
 const json=expression=>JSON.parse(vm.runInContext('JSON.stringify('+expression+')',context));
 const version=staticReadingVersion,index=json('buildSiteSearchIndex()');
 const metadata=json(`({articles:articles.map(({id,module,number,title,group})=>({id,module,number,title,...(group===undefined?{}:{group})})),modules:modules.map(({id,n,name,track})=>({id,n,name,track})),trackDefinitions:Object.fromEntries(Object.entries(trackDefinitions).map(([k,{label,modules,start}])=>[k,{label,modules,start}])),courseReadingStages,learningProfiles:Object.fromEntries(Object.entries(learningProfiles).map(([k,p])=>[k,{track:p.track,label:p.label,targets:p.targets,route:learningProfileRoute(p),gateChapters:learningProfileGateChapters(p),gateEvidence:learningGoalEvidenceKeys(p)}])),conceptDirectoryTitles,conceptDirectoryGroups,trainingDirectoryGroupTitles,quantizationLegacyAnchors,legacyArticleSectionAnchors,legacyGpuDemoTargets,legacyTrackKnowledgeAnchors,attentionValidation:{report:{attention:attentionValidation.report.attention}}})`);
 metadata.readerConceptChapterIndex=json(`Object.fromEntries(Object.entries(fieldConceptMaps).flatMap(([field,{nodes}])=>nodes.map(([id])=>{
  const source=field+'.'+id;
  return [source,learningConceptChapters(source)];
 })))`);
 const trackEntries=Object.fromEntries(Object.entries(metadata.trackDefinitions).map(([key,{start}])=>['/track/'+key+'/',start]));
 const provenance=[];
 function fn(name){
  const code=vm.runInContext(name+'.toString()',context);provenance.push({name,sha256:hash(code)});
  if(name==='escapeHTML')return"const escapeHTML=s=>(''+s).replace(/[&<>\"']/g,c=>'&amp;|&lt;|&gt;|&quot;|&#39;'.split('|')['&<>\"\\''.indexOf(c)]);\n";
  if(name==='sinusoidalPositionPair')return"function sinusoidalPositionPair(w,p,n){const f=1e4**(-2*p/w),a=n*f;return _D0('frequency|angle|sine|cosine',[f,a,Math.sin(a),Math.cos(a)]);}\n";
  if(name==='trainingEscape')return'const trainingEscape=escapeHTML;\n';
  if(name==='hostedPath')return"const hostedPath=v=>infraBasePath==='/'||!_Z(v,'/')||_Z(v,'//')||v===_bP||_Z(v,_bP+'/')?v:_bP+v;\n";
  if(name==='documentPathname')return"const documentPathname=()=>{const p=_L.pathname;return infraBasePath==='/'?p:p===_bP?'/':_Z(p,_bP+'/')?p.slice(_bP.length):p;};\n";
  if(name==='publicRoute')return"const publicRoute=v=>{const[a,d]=_sp(v.replace(/^#/,''),'#'),[f,h]=_sp(a,'?');return hostedPath(f.replace(/\\/?$/,'/')+h+d);};\n";
  if(name==='readerInternalHref')return"const readerInternalHref=v=>_m(_Z(v,'#/')?_u(v):_e(_Z(v,'article/')?'/'+v:v));\n";
  if(name==='normalizeInternalLinks')return"const normalizeInternalLinks=()=>W(_D,'a[href^=\"#/\"],a[href^=\"/\"],a[href^=\"article/\"]').forEach(a=>U(a,'href',_f(F(a,'href'))));\n";
  if(name==='learningConceptChapters')return'const learningConceptChapters=s=>/^[a-z0-9-]+\\.[a-z0-9-]+$/.test(s)?readerConceptChapterIndex[s]||[]:[];\n';
  if(name==='learningProfileGateChapters')return'const learningProfileGateChapters=p=>p.gateChapters;\n';
  if(name==='learningGoalEvidenceKeys')return'const learningGoalEvidenceKeys=p=>p.gateEvidence;\n';
  if(name==='learningGoalEvidenceReturn')return"function learningGoalEvidenceReturn(c,p=_P()){const a=p&&_L.hash?.slice(1),i=a&&_i(c,a);return i&&(p.gateEvidence??learningGoalEvidenceKeys(p)).includes(i)?'/roadmap/'+_pK(p)+'/#'+i:'';}\n";
  if(name==='clearSearchSelection')return"const clearSearchSelection=()=>{searchItems=[];searchIndex=-1;_sI().removeAttribute('aria-activedescendant');};\n";
  if(name==='courseDirectoryEntries')return"function courseDirectoryEntries(c){const g=[];let u;for(const a of c){const t=conceptDirectoryGroups[a.id]||(a.module==='training'?trainingDirectoryGroupTitles[a.group]:'')||'';if(!u||u.module!==a.module||(t&&t!==u.title))g.push(u=_D0('id|module|title|entries',[a.id,a.module,t,[]]));u.entries.push(a);}return g;}\n";
  if(name==='sidebarView')return"function sidebarView(m,c){const t=c?_K(B(c)).track:_M(m).track,d=courseReadingStages[t]?.flatMap(s=>s[1]),A=articles.filter(a=>d?d.includes(a.id):trackForModule(a.module)===t),r=A.filter(a=>progress[a.id]).length,n=A.length,p=A.filter(a=>a.module==='practice').length,s=modules.filter(x=>A.some(a=>a.module===x.id)).map(x=>{const o=x.id===m,h=A.filter(a=>a.module===x.id),l=courseDirectoryEntries(h).map(g=>{const e=g.entries.map(a=>`<a href=\"${_V(a.id)}\" title=\"${_d(a.title)}\" ${a.id===c?'class=\"current\" aria-current=\"page\"':''}>${a.number} ${_d(chapterDirectoryTitle(a))}${progress[a.id]?'<span class=\"read-mark\">✓</span>':''}</a>`).join('');if(!g.title)return e;const v=_d(g.title);return`<section class=\"directory-group side-directory-group\" data-directory-group=\"${g.id}\" aria-label=\"${v}\"><h3 class=\"side-group\">${v}</h3><div class=\"directory-group-items\">${e}</div></section>`;}).join('');return`<details data-directory-module=\"${x.id}\" ${o?'open':''}><summary><a href=\"${_V(h[0].id)}\" ${o&&!c?'class=\"current\" aria-current=\"page\"':''}><span>${x.n}</span>${x.name}</a></summary><div class=\"side-links\">${l}</div></details>`;}).join('');return`<aside class=\"sidebar\" aria-label=\"章节导航\">${t==='ai'?`<a class=\"side-home\" data-track-overview href=\"${_V('transformer-model')}#ai-infra-map\">AI Infra 全貌</a>`:''}<a class=\"side-home\" href=\"/outline/\">← 全站大纲</a>\n  <div class=\"side-heading\"><span>${_q[t]?.label||'综合实战'} · 目录</span><span>${n-p} 章${p?' + 1 实战':''}</span></div>${s}\n  <div class=\"side-progress\"><div><span>本主题阅读进度</span><b>${r} / ${n}</b></div>\n   <div class=\"progress-bar\"><span style=\"width:${r/n*100}%\"></span></div><span>仅保存在当前浏览器</span></div></aside>`;}\n";
  if(name==='sinusoidalPositionOptions')return"const sinusoidalPositionOptions=w=>{const e=_iE();return Array.from({length:w/2},(_,i)=>'<option value=\"'+i+'\">'+(e?'Pair '+i:'第 '+i+' 对')+' · '+2*i+' / '+(2*i+1)+'</option>').join('');};\n";
  if(name==='sinusoidalPositionGraphic')return"function sinusoidalPositionGraphic(w,i,n){const e=_iE(),x=p=>45+12*p,y=v=>79-57*v,c=Array.from({length:33},(_,p)=>Array.from({length:w/2},(_,j)=>sinusoidalPositionPair(w,j,p))),g=k=>c.map((v,p)=>x(p)+','+y(v[i][k]).toFixed(2)).join(' '),s=c.map((v,p)=>v.flatMap(o=>[o.sine,o.cosine]).map((a,d)=>`<rect x=\"${x(p)-6}\" y=\"${182+d*13}\" width=\"12\" height=\"13\" class=\"pe-cell pe-${a<0?'negative':'positive'}\" fill-opacity=\"${Math.abs(a).toFixed(4)}\"/>`).join('')).join(''),b=182+w*13,u=c[n][i],m=x(n);return`<svg class=\"pe-plot\" viewBox=\"0 0 452 ${b+29}\" role=\"img\" aria-label=\"${e?`Width ${w}, pair ${i} sinusoidal curves and encoding matrix across positions 0..32 (highlighting p=${n}).`:`宽度 ${w}，第 ${i} 对特征在位置 0 到 32 的曲线与编码矩阵。标出位置 ${n}。`}\">\n  <rect x=\"45\" y=\"22\" width=\"384\" height=\"114\" class=\"pe-plot-surface\"/>\n  <path d=\"M45 22H429M45 79H429M45 136H429\" class=\"pe-grid\"/>\n  ${[[27,1],[84,0],[141,'−1']].map(([Y,t])=>`<text x=\"34\" y=\"${Y}\" text-anchor=\"end\">${t}</text>`).join('')}\n  ${['sine','cosine'].map(k=>`<polyline points=\"${g(k)}\" class=\"pe-${k}-line\"/>`).join('')}\n  <text x=\"39\" y=\"166\">${e?'Encoding Matrix':'编码矩阵'}</text><text x=\"435\" y=\"166\" text-anchor=\"end\">${e?'1 column per position':'一列对应一个位置'}</text>\n  <rect x=\"39\" y=\"182\" width=\"396\" height=\"${w*13}\" class=\"pe-matrix-surface\"/>\n  ${s}\n  <rect x=\"39\" y=\"${182+i*26}\" width=\"396\" height=\"26\" class=\"pe-pair-outline\"/>\n  ${[0,1].map(d=>`<text x=\"32\" y=\"${193+i*26+d*13}\" text-anchor=\"end\">${2*i+d}</text>`).join('\\n  ')}\n  <path d=\"M${m} 22V136M${m} 176V${b+3}\" class=\"pe-position-line\"/>\n  ${['sine','cosine'].map(k=>`<circle cx=\"${m}\" cy=\"${y(u[k])}\" r=\"4.6\" class=\"pe-${k}-point\"/>`).join('')}\n  ${[0,8,16,24,32].map(p=>`<text x=\"${x(p)}\" y=\"${b+21}\" text-anchor=\"middle\">${p}</text>`).join('')}\n </svg>`;}\n";
  if(name==='chapterReadingNav')return"function chapterReadingNav(a){const r=_K(a);return'<nav class=\"article-nav\" aria-label=\"相邻文章\"><p class=\"reading-sequence-label\">按学习路线连续阅读 · '+(_q[r.track]?.label||'综合实战')+'</p>'+[['previous','← 上一篇',r.previous,'route','← 开始之前','本方向的整体路线'],['next','下一篇 →',r.next,'synthesis','串起整条主线 →','完成跨章推演']].map(([d,s,p,k,f,t])=>p?`<a data-reading-direction=\"${d}\" href=\"${articleURL(p.id)}\"><small>${s}</small>${p.number} ${p.title}</a>`:`<a href=\"/roadmap/?track=${r.track}#${k}-${r.track}\"><small>${f}</small>${t}</a>`).join('')+'</nav>';}\n";
  if(name==='learningContextHref')return"function learningContextHref(h){if(!_1(h)||!_Z(h,'/')||_Z(h,'//'))return h;const[w,f]=_sp(h,'#'),[p,q0]=_sp(w,'?'),q=_3(q0.slice(1)),a=_mA(p),m=_mA(p,'module'),r=/\\/roadmap\\/?$/.test(p)?f.match(/^#route-chapter-(cloud|ai|agent)-([a-z0-9-]+)$/):null,l=/\\/labs\\/?$/.test(p)&&/^#lab-[a-z0-9-]+$/.test(f);if(!a&&!m&&!r&&!l)return h;const b=_P(),x=q.has('goal'),cP=_L.pathname||'',e=_3(_L.search),c=_mA(cP),g=b&&_pK(b),v=b&&c&&_k(b).includes(c),o=()=>p+'?'+q.toString()+f;if(l)return x||q.has('returnGoal')||!b||q.get('track')!==b.track?h:(q.set('goal',g),o());if(r){if(x||b?.track!==r[1]||q.get('track')!==r[1])return h;const u=b.route.includes(r[2]);if(!u&&!(v&&c===r[2]))return h;q.delete('track');const s=q.toString();return p.replace(/\\/roadmap\\/?$/,'/roadmap/'+g+'/')+(s?'?'+s:'')+(u?'#goal-chapter-'+r[2]:'#goal-gate');}let d=!1;const y=(k,z)=>{q.set(k,z);d=!0;};if(a&&c&&!q.has('fromConcept')&&e.has('fromConcept')){const s=e.get('fromConcept'),z=a===c?[]:learningConceptChapters(s);if(a===c||(z.includes(c)&&z.includes(a))){y('fromConcept',s);if(!x&&!q.has('returnGoal')&&e.has('returnGoal'))q.set('returnGoal',e.get('returnGoal'));}}if(m==='practice'){const u=B(c),t=q.get('track')||(x?_p[q.get('goal')]:null)?.track||b?.track||e.get('track')||(u?_K(u).track:null);if(t&&_A(_q,t)&&!q.has('track'))y('track',t);if(!x&&b&&b.track===t)y('goal',g);}else if(!x&&b){const k=z=>modules.some(n=>n.id===z&&n.track===b.track);if(a?b.route.includes(a)||(v&&c===a):k(m))y('goal',g);else if(a&&q.has('fromConcept')&&!q.has('returnGoal')){const s=q.get('fromConcept').split('.')[0];if(s===_mA(cP,'module')&&k(s))y('returnGoal',g);}}return d?o():h;}\n";
  if(name==='searchContains')return"const searchContains=(t,m)=>searchFind(t,m)>=0;\n";
  if(name==='searchFind')return"function searchFind(t,m,f=0){for(let a=t.indexOf(m,f);a>=0;a=t.indexOf(m,a+1))if(!/^[a-z0-9_.+]+$/.test(m)||!/[a-z0-9]/.test((t[a-1]||'')+(t[a+m.length]||'')))return a;return-1;}\n";
  if(name==='normalizeSearchText')return"const normalizeSearchText=v=>_sC((''+(v||'')).normalize('NFKC').toLowerCase()).replace(/[^\\p{L}\\p{N}._+]+/gu,' ').trim();\n";
  if(name==='searchPlainText')return"const searchPlainText=v=>_sC((''+(v||'')).replace(/<[^>]*>/g,' ').replace(/&(#x[\\da-f]+|#\\d+|amp|lt|gt|quot|#39|nbsp);/gi,(_,e)=>{const k=e.toLowerCase();if(k[0]!=='#')return{amp:'&',lt:'<',gt:'>',quot:'\"',nbsp:' '}[k]||\"'\";const n=+(k[1]==='x'?'0'+k.slice(1):k.slice(1));return n>=0&&n<=1114111?String.fromCodePoint(n):' ';})).replace(/\\s+/g,' ').trim();\n";
  if(name==='rankSiteSearch')return"function rankSiteSearch(v,x){const q=_g(v),t=_U(q.split(' ').filter(Boolean)),d=x??_err('pass search candidates explicitly');if(!t.length)return(''+v).trim()?[]:searchSuggestions.map(s=>d.find(e=>e.id===s.id)).filter(Boolean).map(e=>({...e,excerpt:siteSearchExcerpt(e.desc,[]),terms:[],matchLabel:'从这里开始'}));const A=s=>t.every(m=>_X(s,m)),C=s=>t.filter(m=>_X(s,m)).length,o=[];for(const e of d){if(!A(e.allNorm))continue;const f=p=>e.segments.find(p),u=e.type==='article';let r=7,g=null,l='关键词分布在本页';if(e.titleNorm===q)r=0,l='标题匹配';else if(u&&(g=f(s=>s.headingNorm===q&&(s.subsection||/^section-\\d+$/.test(s.anchor)))))r=4,l='小节标题匹配';else if(A(e.titleNorm))r=_X(e.titleNorm,q)?1:2,l='标题匹配';else if((g=f(s=>s.conceptNorm===q)))r=2,l='概念匹配';else if(A(e.descNorm))r=3,l='简介或主题匹配';else if((g=f(s=>A(s.headingNorm))))r=4,l='小节标题匹配';else if((g=e.segments.filter(s=>!s.subsection&&A(s.norm)).sort((a,b)=>+A(b.proseNorm)-+A(a.proseNorm)||C(b.headingNorm)-C(a.headingNorm)||+_X(b.norm,q)-+_X(a.norm,q))[0]))r=A(g.proseNorm)?5:6,l=r===5?'正文匹配':'源码匹配';let a=u?g?.anchor:g?.anchor||e.anchor;if(u&&r>=5&&C(e.titleNorm)>0&&g&&!C(g.headingNorm))a=void 0,l='标题与正文匹配';let c=g&&(r===4||l==='概念匹配')?g.heading+'。'+g.text:g?.text||e.desc;if(g?.subsection){const[y,z]=g.range;c=g.heading+'。'+f(s=>s.anchor===g.parent).text.slice(y,Math.min(z,y+137)).trimStart();}o.push(_z({...e},_D0('titlePhraseStart|headingExact|path|anchor|tier|titleCoverage|descCoverage|phraseMatch|matchLabel|excerpt|terms',[+e.titleNorm.startsWith(q),+(r===4&&g.headingNorm===q),e.path+(g?.query?'?'+g.query:''),a,r,C(e.titleNorm),C(e.descNorm),+_X(g?.norm||e.allNorm,q),l,siteSearchExcerpt(c,t),t])));}return o.sort((a,b)=>a.tier-b.tier||b.headingExact-a.headingExact||b.titlePhraseStart-a.titlePhraseStart||b.titleCoverage-a.titleCoverage||b.descCoverage-a.descCoverage||b.phraseMatch-a.phraseMatch||a.order-b.order);}\n";
  if(name==='sinusoidalPositionReading')return"function sinusoidalPositionReading(w,p,n){const e=_iE(),r=sinusoidalPositionPair(w,p,n),f=+r.frequency.toPrecision(5),a=+r.angle.toPrecision(5),l=(2*Math.PI/r.frequency).toFixed(3);return`<span><b>p = ${n}</b> · ${e?'dims '+2*p+' &amp;':'维度 '+2*p+' 和'} ${2*p+1}</span>\n  <span>${e?f+' rad/pos · phase '+a+' rad':'每格转 '+f+' 弧度 · 相位 '+a+' 弧度'}</span>\n  <span>[sin, cos] = <b>[${r.sine.toFixed(4)}, ${r.cosine.toFixed(4)}]</b></span>\n  <span>${e?'Wavelength ≈ '+l+' positions':'连续周期约 '+l+' 个位置单位'}</span>`;}\n";
  if(name==='initSinusoidalPositionDemo')return"function initSinusoidalPositionDemo(){const d=J('sinusoidal-position-demo');if(!d)return;const e=_iE(),[w,p,n,c,r]='width|pair|position|chart|reading'.split('|').map(k=>Q(d,'[data-pe-'+k+']')),g=Q(d,'legend'),l=W(d,'fieldset label');if(g)g.textContent=e?'Sinusoidal Position Encoding Parameters':'正弦位置编码参数';(e?'Feature Width D|Channel Pair i|Position p':'特征宽度 D|特征对 i|位置 p').split('|').forEach((v,i)=>{if(l[i]?.firstChild?.nodeType===3)l[i].firstChild.nodeValue=v;});const q=+p.value||0,m=w.value==='8'?8:4;p.innerHTML=sinusoidalPositionOptions(m);p.value=''+Math.min(q,m/2-1);[['.pe-curve-key span',e?'sin · even dim|cos · odd dim|X-axis: position p':'sin · 偶数维|cos · 奇数维|横轴为位置 p'],['p.pe-matrix-key span',e?'Negative|Near 0|Positive':'负值|浅色接近 0|正值']].forEach(([s,t])=>{const k=W(d,s);t.split('|').forEach((v,i)=>{if(k[i])k[i].textContent=v;});});const u=()=>{const x=w.value==='8'?8:4,y=Math.min(+p.value||0,x/2-1),z=+n.value;if(p.options.length!==x/2)p.innerHTML=sinusoidalPositionOptions(x),p.value=''+y;c.innerHTML=sinusoidalPositionGraphic(x,y,z);r.innerHTML=sinusoidalPositionReading(x,y,z);};w.onchange=p.onchange=n.oninput=u;Q(d,'fieldset').disabled=!1;u();}\n";
  if(name==='sloCalculation')return"function sloCalculation(t,g,p){if(!_iS(t)||!_iS(g)||t<0||g<0||g>t||!_2(p)||p<=0||p>=100)return{error:_iE()?'Enter valid integer event counts (good <= total) and an SLO target between 0% and 100%.':'请输入有效整数事件数，且好事件不超过总数；目标需大于0%且小于100%。'};if(!t)return{empty:!0};const a=t*(1-p/100),b=t-g;return _D0('success|remaining|burn',[g/t*100,a-b,b/a]);}\n";
  if(name==='kvCalculation')return"function kvCalculation(...v){const e=_iE();if(v.some(x=>!_iS(x)||x<1||x>1e6))return{error:e?'Enter positive integers between 1 and 1,000,000 (unsharded logical capacity).':'请输入1到1000000之间的正整数；这是未分片的逻辑容量估算。'};const p=2*v[0]*v[1]*v[2]*v[3],t=p*v[4]*v[5];return _iS(t)?_D0('perToken|perRequestGiB|totalGiB',[p,p*v[4]/2**30,t/2**30]):{error:e?'Parameter combination exceeds safe integer precision. Reduce values.':'输入组合过大，超出精确整数计算范围。请缩小参数。'};}\n";
  if(name==='attentionExample')return"function attentionExample(p,c,f){const{queries:q,keys:k,values:v}=_aV,u=q[p],n=c?p+1:k.length,s=k.slice(0,n).map(y=>u.reduce((a,x,i)=>a+x*y[i],0)/Math.sqrt(u.length)),m=Math.max(...s),e=s.map(x=>Math.exp(x-m)),d=e.reduce((x,y)=>x+y,0),w=e.map(x=>x/d).concat(Array(k.length-n).fill(0)),a=v.map((x,i)=>f&&i===3?[999,-999]:x);return{weights:w,output:v[0].map((_,j)=>w.reduce((r,z,i)=>r+z*a[i][j],0))};}\n";
  if(name==='renderSearch')return"function renderSearch(q,k){clearSearchSelection();const n=k.length;searchItems=k.slice(0,24);_sSt().textContent=q.trim()?n?'找到 '+n+' 项'+(n>24?'，先显示前24项；可补充关键词缩小范围。':''):'没有找到匹配内容。':'可搜'+_a.length+'章、"+searchKnowledgeCount+"个知识点；先选一项，或输入技术名。';_sRs().innerHTML=searchItems.length?searchItems.map((r,i)=>`<a class=\"search-result\" id=\"site-search-${i}\" role=\"option\" aria-selected=\"false\" tabindex=\"-1\" href=\"${_m(_e(r.path)+(r.anchor?'#'+r.anchor:''))}\"><small>${r.type==='knowledge'?'系统知识点':'章节 '+r.number} · ${E(_M(r.module).name)}<span>${r.matchLabel}</span></small>${[['strong',r.titleText],['p',r.excerpt]].map(([t,v])=>`<${t}>${siteSearchHighlight(v,r.terms)}</${t}>`).join('')}</a>`).join(''):'<p class=\"search-empty\">试试「GPU」「幂等」或「恢复」。多个关键词之间加空格。</p>';}\n";
  if(name==='hydrateStaticArticle')return"function hydrateStaticArticle(){const s=$('#app'),p=documentPathname(),g=k=>F(s,'data-static-'+k);if(g('path')!==p||g('version')!==staticReadingVersion)return!1;const d=p.split('/').filter(Boolean),i=g('article'),a=B(i),x=d[0]==='article'?d[1]:d[0]==='track'?_q[d[1]]?.start:d[0]==='module'&&d[1]==='practice'?practiceArticleForContext()?.id:null;if(!a||x!==i||!$('.doc-layout .article'))return!1;currentPath=p;const b=$('.sidebar');if(_x(progress).some(k=>progress[k])&&b){const o=[...(W(b,'details')||[])].map(t=>t.open);b.outerHTML=sidebarView(a.module,i);[...(W($('.sidebar'),'details')||[])].forEach((t,k)=>{if(k<o.length)t.open=o[k];});}const n=learningGoalChapterNav(a),v=$('.goal-reading-nav')||$('.article-nav');if(n&&v)v.outerHTML=n;if(d[0]==='track'&&_L.search)U($('.track-entry-head a'),'href',_L.pathname+_L.search+'#section-1');const m=$('[data-track-roadmap]'),t=_K(a).track;if(m&&_L.search){const r=trackRoadmapLink(t);U(m,'href',r.href);m.textContent=r.label;}const l=$('[data-read=\"'+i+'\"]');if(l){_4(l,'done',!!progress[i]);l.textContent=_rdL(_iE(),progress[i]);}let c=!1;for(const u of W(_D,'input[data-check]')){const k=u.dataset.check;u.checked!==u.defaultChecked?(checks[k]=u.checked,c=!0):u.checked=!!checks[k];}c&&writeStore('cloudinfra-checks',checks);W(_D,'.top-nav a').forEach(e=>e.classList.remove('active'));$('.top-nav a[href=\"'+_u('#/track/'+t)+'\"]')?.classList.add('active');normalizeInternalLinks();initInteractive();initReadingComfort();initFieldConceptMaps();U(s,'data-hydrated-static','true');const q=legacySectionTarget(i,_3(_L.search||'').get('section')),z=_D.activeElement?.matches?.('input,textarea,select,button,summary,a[href]'),w=(e,f)=>{if((_oD(e)||f)&&!z)e?.scrollIntoView(_bI);},h=_hI();h?_rA(()=>w(J(h),!1)):q&&_rA(()=>w(J(/^\\d+$/.test(q)?'section-'+q:q),!0));return!0;}\n";
  if(name==='initReaderActions')return"function initReaderActions(){W(_D,'button[data-download-note]').forEach(b=>b.onclick=()=>{const e=_iE(),d=_C(b,'details'),x=Q(d,'[data-reader-answer]'),y=Q(d,'[data-reader-question]');if(!x||!y)return;const v=x.value.trim(),q=y.value.trim(),r=Q(d,'.reader-error');if(!v&&!q){r.textContent=e?'Write down an exercise result or a specific question before downloading.':'先写下一项练习结果或一个具体问题，再下载。';return;}r.textContent='';const a=B(b.dataset.downloadNote),m=e?'Not entered':'未填写',u=URL.createObjectURL(new Blob([[e?'InfraAtlas Study Note':'InfraGuide 阅读记录',a.number+' '+(e?getChapterEnBrief(a.id)?.titleEn||a.id:a.title),publicSiteOrigin+'/article/'+a.id+'/'+(e?'?lang=en':''),'',e?'Exercise Answer / Lab Observation:':'练习答案 / 实验结果：',v||m,'',e?'Open Question / Example Requested:':'卡点 / 希望补充的例子：',q||m,'',e?'This local study record was authored explicitly by the reader in their browser.':'这是一份读者主动填写的记录，不代表网站已自动收到反馈。'].join('\\n')],{type:'text/plain;charset=utf-8'})),l=_z(C('a'),{href:u,download:'infraguide-'+a.id+'-notes.txt'});_D.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),1e3);r.textContent=e?'Study note downloaded (.txt) — ready to archive or share.':'阅读记录已生成，可回到原文评论或私信中分享。'});W(_D,'.share-url').forEach(i=>i.onclick=()=>i.select());}\n";
  if(name==='initScalingDemo')return"function initScalingDemo(){const h=$('#scaling-demo');if(!h)return;const e=_iE(),g=(i,d)=>$('#'+i)?.value||d;h.innerHTML=`<div class=\"interactive\"><p class=\"demo-caption\">${e?'Formula sandbox: default numbers illustrate scaling math rather than a hardware benchmark. Plug in your measured throughput under identical batch/precision settings.':'计算示例：初始数值仅演示公式，不是实测基准。可填入同口径的真实结果。'}</p>${_cF([['base-throughput',e?'1-GPU Throughput (samples/s)':'单卡吞吐（样本/秒）',.01,'any',g('base-throughput','100')],['multi-throughput',e?'Multi-GPU Throughput (samples/s)':'多卡吞吐（样本/秒）',.01,'any',g('multi-throughput','620')],['gpu-count',e?'GPU Count':'GPU 数量','1\" max=\"100000',1,g('gpu-count','8')]])}<div id=\"calc-result\" aria-live=\"polite\"></div></div>`;const c=()=>{const n=_iE(),a=+g('base-throughput',0),b=+g('multi-throughput',0),k=+$('#gpu-count').value;$('#calc-result').innerHTML=!_2(a)||!_2(b)||a<=0||b<=0||!_iI(k)||k<1||k>1e5?`<p class=\"calc-error\">${n?'Enter positive throughput values and a valid integer GPU count.':'请输入正数吞吐和有效的整数 GPU 数量。'}</p>`:_cO([[(b/a).toFixed(2)+'×',n?'Throughput Speedup':'吞吐加速比'],[(b/a/k*100).toFixed(1)+'%',n?'Scaling Efficiency':'扩展效率']])+(b/a/k>1?`<p class=\"demo-caption\">${n?'Efficiency > 100%: double-check measurement parity; cache-fit effects can occasionally yield superlinear scaling.':'效率超过 100%，请检查比较口径；缓存和工作负载变化也可能带来超线性结果。'}</p>`:'');};W(h,'.calc-fields input').forEach(i=>Y(i,'input',c));c();}\n";
  if(name==='initAttentionDemo')return"function initAttentionDemo(){const p=Q($('[data-attention-demo]'),'[data-attention-live]');if(!p)return;const e=_iE(),x=Q(p,'[data-position].active'),c0=Q(p,'[data-causal]'),f0=Q(p,'[data-future]'),iC=c0?c0.checked:!0,iF=!!f0?.checked;let k=x?+x.dataset.position||0:0;p.innerHTML=`<div class=\"interactive\"><div class=\"segmented\" role=\"group\" aria-label=\"${e?'Select query position':'选择查询位置'}\">${_aV.queries.map((_,i)=>`<button type=\"button\" data-position=\"${i}\">${e?'Pos ':'位置 '}${i}</button>`).join('')}</div><div class=\"attention-controls\">${[['causal',iC,e?'Apply Causal Mask':'使用因果掩码'],['future',iF,e?'Perturb Pos 3 Value V → [999, −999]':'把位置 3 的 V 改为 [999, −999]']].map(([d,v,t])=>`<label><input type=\"checkbox\" data-${d}${v?' checked':''}> ${t}</label>`).join('')}</div><div class=\"attention-weights\"></div><p class=\"attention-output\" aria-live=\"polite\"></p></div>`;const b=[...W(p,'[data-position]')],[c,f,w,o]='[data-causal]|[data-future]|.attention-weights|.attention-output'.split('|').map(s=>Q(p,s)),u=()=>{const n=_iE(),m=c.checked,r=attentionExample(k,m,f.checked);b.forEach((t,i)=>{const s=i===k;_4(t,'active',s);U(t,'aria-pressed',''+s);});w.innerHTML=r.weights.map((v,i)=>{const z=m&&i>k;return`<div class=\"${z?'masked':''}\"><small>${n?'Pos ':'位置 '}${i}</small><b>${(v*100).toFixed(1)}%</b><span>${z?n?'Masked':'屏蔽':n?'Attended':'参与加权'}</span></div>`;}).join('');o.textContent=(n?'Output vector at Pos '+k+': ':'位置 '+k+' 的输出向量 ')+'['+r.output.map(v=>v.toFixed(3)).join(', ').replaceAll('-','−')+']';};b.forEach((t,i)=>t.onclick=()=>{k=i;u();});c.onchange=f.onchange=u;u();}\n";
  if(name==='initSystemInteractive')return"function initSystemInteractive(){const e=_iE();initSinusoidalPositionDemo();const s=J('slo-demo');if(s){const g=(k,d)=>J('slo-'+k)?.value??d;s.innerHTML=`<div class=\"interactive\"><div class=\"demo-title\">${e?'Error-Budget &amp; Burn-Rate Calculator <span>Single evaluation window · Sample traffic':'错误预算计算器 <span>同一统计窗口 · 示例数据'}</span></div>${_cF([['total',e?'Total Valid Events':'总事件数',0,1,g('total','1000')],['good',e?'Good Events':'好事件数',0,1,g('good','989')],['target',e?'SLO Target (%)':'SLO目标（%）','0.001\" max=\"99.999',.01,g('target','99')]],'slo-')}<div class=\"calc-result\" aria-live=\"polite\"></div></div>`;const c=()=>{const n=_iE(),w=['total','good','target'].map(k=>J('slo-'+k).value),r=w.some(x=>!x.trim())?{error:n?'Fill in all fields.':'请填写全部字段。'}:sloCalculation(...w.map(Number));Q(s,'.calc-result').innerHTML=r.error?'<p class=\"calc-error\">'+r.error+'</p>':r.empty?'<p class=\"demo-caption\">'+(n?'No traffic: 0 total events cannot claim 100% reliability.':'无数据：总事件数为0，不能声称100%可靠。')+'</p>':_cO([[r.success.toFixed(2)+'%',n?'Global Good-Event Ratio':'全局好事件比例'],[r.remaining.toFixed(2),n?'Remaining Bad-Event Budget':'剩余坏事件预算'],[r.burn.toFixed(2)+'×',n?'Error-Budget Burn Rate':'预算消耗率']]);};W(s,'input').forEach(i=>Y(i,'input',c));c();}const v=J('kv-demo');if(v){const ks='layers|heads|dimension|bytes|tokens|requests'.split('|'),fs=(e?'Layers|KV Heads|Head Dim|Bytes / Elem|Tokens / Req|Concurrent Reqs':'层数|KV头数|头维度|元素字节数|每请求保留token|并发请求').split('|').map((l,i)=>[ks[i],l,J('kv-'+ks[i])?.value??''+[32,8,128,2,4096,16][i]]);v.innerHTML=`<div class=\"interactive\"><div class=\"demo-title\">${e?'Logical KV Cache Capacity Calculator <span>Excludes model weights, workspace &amp; paging metadata':'KV逻辑容量计算器 <span>不含权重、工作区或分页开销'}</span></div>${_cF(fs.map(([k,l,x])=>[k,l,'1\" max=\"1000000',1,x]),'kv-')}<div class=\"calc-result\" aria-live=\"polite\"></div><p class=\"demo-caption\">${e?'Standard causal KV cache across uniform layers without cross-request prefix sharing (unsharded logical total).':'常规稠密注意力、各层维度一致、无跨请求共享。结果是逻辑总量，不是多卡情况下的每卡实测。'}</p></div>`;const c=()=>{const n=_iE(),r=kvCalculation(...fs.map(([k])=>+J('kv-'+k).value));Q(v,'.calc-result').innerHTML=r.error?'<p class=\"calc-error\">'+r.error+'</p>':_cO([[(r.perToken/1024).toFixed(1),'KiB / token'],[r.perRequestGiB.toFixed(3),n?'GiB / Request':'GiB / 请求'],[r.totalGiB.toFixed(3),n?'GiB / Total Logical KV':'GiB / 总逻辑KV']]);};W(v,'input').forEach(i=>Y(i,'input',c));c();}}\n";
  if(name==='restoreDocumentFragment')return"function restoreDocumentFragment(f=!1){const h=_L.hash,i=_hI();if(i)_rA(()=>{const t=_L.hash===h&&J(i);if(!t)return;_oD(t);if(f){t.hasAttribute('tabindex')||U(t,'tabindex','-1');t.focus(_pS);}t.scrollIntoView(_bI);});}\n";
  if(name==='selectedLearningProfile')return"function selectedLearningProfile(){return _p[[_mA(_L.pathname||'','roadmap'),_3(_L.search).get('goal')].find(k=>_A(_p,k))]||null;}\n";
  if(name==='trackRoadmapLink')return"function trackRoadmapLink(t){const p=selectedLearningProfile(),g=p?.track===t&&_pK(p);return{href:'/roadmap/'+(g?g+'/#learning-goal':'?track='+t+'#route-'+t),label:(g?p.label:'学习')+'路线 →'};}\n";
  if(name==='practiceArticleForContext')return"function practiceArticleForContext(){const t=_3(_L.search).get('track')||selectedLearningProfile()?.track,p=articles.filter(a=>a.module==='practice');return p.find(a=>_K(a).track===t)||p[0];}\n";
  if(name==='chapterReadingContext')return"function chapterReadingContext(a){const m=(t,i,x,p,n,s='')=>_D0('track|ids|index|previous|next|stage',[t,i,x,p,n,s]);if(!a)return m('shared',[],-1,null,null);for(const[t,g]of _t(courseReadingStages)){const d=g.flatMap(s=>s[1]),x=d.indexOf(a.id);if(x>=0)return m(t,d,x,B(d[x-1]),B(d[x+1]),g.find(s=>s[1].includes(a.id))[0]);}return m(_M(a.module).track,[a.id],0,null,null);}\n";
  if(name==='readingArticleURL')return"const readingArticleURL=i=>{const p=selectedLearningProfile();return articleURL(i)+(p?.route.includes(i)?'?goal='+_pK(p):'');};\n";
  if(name==='learningProfilePriority')return"const learningProfilePriority=(i,p)=>p.targets.includes(i)?'岗位重点':p.route.includes(i)?'先修基础':'选学专题';\n";
  if(name==='readStore')return"const readStore=(k,f)=>{try{return _9(_S.getItem(k))??f}catch{return f}};\n";
  if(name==='writeStore')return"const writeStore=(k,v)=>{try{return _S.setItem(k,JSON.stringify(v)),!0}catch{return!1}};\n";
  if(name==='followCourseRedirect')return"const followCourseRedirect=()=>{const d=courseRedirectFor(documentPathname(),_L.search||'',_L.hash||'');if(!d)return!1;const u=hostedPath(d);return u.split('#',1)[0]===_L.pathname+_L.search?(history.replaceState(history.state,'',u),restoreDocumentFragment(),!1):(_L.replace(u),!0);};\n";
  if(name==='siteSearchExcerpt')return"function siteSearchExcerpt(t,m){const p=(''+(t||'')).replace(/\\s+/g,' ').trim(),l=p.toLowerCase(),a=[...m].sort((x,y)=>y.length-x.length).map(x=>searchFind(l,x)).find(i=>i>=0)??0;let s=Math.max(0,a-34);while(s>0&&/^[a-z0-9_.-]{2}/i.test(p.slice(s-1))&&a-s<64)s--;const e=Math.min(p.length,s+136);return(s?'…':'')+p.slice(s,e)+(e<p.length?'…':'');}\n";
  if(name==='siteSearchHighlight')return"function siteSearchHighlight(v,t){const x=''+v,l=x.toLowerCase(),h=[];for(const m of t)for(let a=searchFind(l,m);a>=0;a=searchFind(l,m,a+m.length))h.push([a,a+m.length]);h.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);let c=0,o='';for(const[s,e]of h)if(s>=c)o+=escapeHTML(x.slice(c,s))+'<mark>'+escapeHTML(x.slice(s,e))+'</mark>',c=e;return o+escapeHTML(x.slice(c));}\n";
  if(name==='courseRedirectFor')return"function courseRedirectFor(p,s='',h=''){if(/^\\/start\\/?$/.test(p))return'/'+s+h;let d=()=>{try{return _b(h.slice(1))}catch{}},t=p.match(/^\\/track\\/(cloud|ai|agent)\\/?$/);if(t){let a=d();if(a===void 0)return null;if(legacyTrackKnowledgeAnchors[t[1]].includes(a))return'/module/'+{cloud:'compute',ai:'model-foundations',agent:'agent'}[t[1]]+'/'+s+h;}let r=/^\\/module\\/practice\\/?$/.test(p),o=r?'training-lab':_mA(p),g=o==='gpu-cluster';if(!g&&o!=='model-serving'&&!_A(legacyArticleSectionAnchors,o))return null;let m=o==='model-serving'?quantizationLegacyAnchors:legacyArticleSectionAnchors[o],q=_3(s);if(r){let k=q.get('track')||_p[q.get('goal')]?.track;if(k==='cloud'||k==='agent')return null;}let a=d();if(a===void 0)return null;if(!a&&q.has('section')){let c=q.get('section');a=g?c:'section-'+c;}let v=g&&_A(legacyGpuDemoTargets,a)?legacyGpuDemoTargets[a]:null;if(!v&&(!m||!_A(m,a)))return null;q.delete('section');let u=q.toString();return'/article/'+(v||(o==='model-serving'?'quantization-serving':o))+'/'+(u?'?'+u:'')+'#'+(v?a:m[a]);}\n";
  const body=name==='learningGoalEvidenceReturn'?code.replace('profile.gateEvidence??learningGoalEvidenceKeys(profile)','profile.gateEvidence'):name==='siteSearchHighlight'?code.replace(/const escape=s=>String\(s\)\.replace\([\s\S]*?\[c\]\)\);/,'const escape=escapeHTML;'):code;
  return (body.startsWith('function '+name+'(')||body.startsWith('async function '+name+'('))?body+'\n':'const '+name+'='+body+';\n';
 }
 function asset(stem,extension,body){
  const sha256=hash(body),name=stem+'.'+sha256.slice(0,12)+'.'+extension,url=assetPublicPath+name,file=url.slice(1);
  fs.mkdirSync(assetDirectory,{recursive:true});const target=path.join(assetDirectory,name);
  // Retain earlier published hashes. Never clear the asset directory during a build.
  if(!fs.existsSync(target))fs.writeFileSync(target,body);else if(hash(fs.readFileSync(target))!==sha256)throw Error('Content hash collision: '+name);
  return {file,url,bytes:Buffer.byteLength(body),sha256};
 }
 const names=['hostedPath','documentPathname','publicRoute','readerInternalHref','cleanInternalHTML','normalizeInternalLinks','initReaderActions','chapterDirectoryTitle','courseDirectoryEntries','chapterReadingContext','chapterReadingNav','selectedLearningProfile','trackRoadmapLink','learningProfilePriority','learningProfileGateChapters','readingArticleURL','learningGoalEvidenceID','learningGoalEvidenceKeys','learningGoalEvidenceReturn','learningGoalChapterNav','learningConceptChapters','learningContextHref','practiceArticleForContext','sidebarView','courseRedirectFor','legacySectionTarget','restoreDocumentFragment','hydrateStaticArticle','initScalingDemo','initInteractive','attentionExample','initAttentionDemo','sloCalculation','kvCalculation','sinusoidalPositionPair','sinusoidalPositionGraphic','sinusoidalPositionReading','sinusoidalPositionOptions','initSinusoidalPositionDemo','initSystemInteractive','readStore','writeStore','toast'];
 const searchFunctions=['searchPlainText','normalizeSearchText','searchFind','searchContains','siteSearchExcerpt','rankSiteSearch','siteSearchHighlight'];
 const suggestions=json("rankSiteSearch('').map(({id,type,titleText,desc,module,number,path,anchor})=>({id,type,titleText,desc,module,number,path,anchor}))");
 const {catalogAsset:searchCatalogAsset,routeAssets:searchRouteAssets,shardAssets:searchShardAssets,suggestions:searchSuggestions,knowledgeCount:searchKnowledgeCount}=
  buildSearchData({index,normalizeSearchText:vm.runInContext('normalizeSearchText',context),asset,version,suggestions});
 const app=readSource('dist/app.js'),start=app.indexOf("$('#search-open').onclick"),end=app.indexOf('function followCourseRedirect');
 if(start<0||end<=start)throw Error('Full app event boundaries changed');
 const rawGlue=app.slice(start,end);
 const filterBranch="const f=e.target.closest('[data-filter]');if(f){filter=f.dataset.filter;renderModuleGrid()}";
 if(!rawGlue.includes(filterBranch))throw Error('Full app event structure changed');
 const glue=`const d=_sD(),i=_sI(),t=$('#theme'),m=$('#mobile-menu');let g=!1;const j=()=>{g=!1;d.showModal();U(i,'aria-expanded','true');i.value='';_sr();i.focus();},h=u=>{const a=_c(u,_L.href);return a.origin===_L.origin&&a.pathname===_L.pathname&&a.search===_L.search&&!!a.hash&&!_Z(a.hash,'#/')&&(d.close(),_L.hash!==a.hash&&(_L.hash=a.hash),_R(!0),!0);},k=v=>{const e=_iE();_4(_0,'dark',v);U(t,'aria-label',e?'Switch to '+(v?'light':'dark')+' mode':'切换'+(v?'浅':'深')+'色模式');};$('#search-open').onclick=j;$('#search-close').onclick=()=>d.close();listen(i,'compositionstart',()=>{if(d.open)g=!0,suspendSearch();});listen(i,'compositionend',e=>{if(g&&d.open)g=!1,_sr(e.target.value);});listen(i,'input',e=>{if(d.open&&!g&&!e.isComposing)_sr(e.target.value);});listen(d,'click',e=>{const r=_T(e,'.search-result');r&&!e.defaultPrevented&&!(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)&&h(r.href)?_8(e):(r||e.target===d)&&d.close();});listen(d,'close',()=>{if(!d.open)g=!1,U(i,'aria-expanded','false'),suspendSearch();});listen(i,'keydown',e=>{if(!d.open||g||e.isComposing||e.keyCode===229)return;const w=e.key==='ArrowDown',n=searchItems.length;if(w||e.key==='ArrowUp'){_8(e);if(!n)return;searchIndex=searchIndex<0?(w?0:n-1):(searchIndex+(w?1:-1)+n)%n;U(i,'aria-activedescendant','site-search-'+searchIndex);W(_D,'.search-result').forEach((a,x)=>{const s=x===searchIndex;_4(a,'selected',s);U(a,'aria-selected',''+s);s&&a.scrollIntoView({block:'nearest'});});}else if(e.key==='Enter'&&n){_8(e);const r=searchItems[Math.max(0,searchIndex)],u=_m(_e(r.path)+(r.anchor?'#'+r.anchor:''));h(u)||(_L.assign(u),d.close());}});listen(_D,'keydown',e=>{const q=(e.metaKey||e.ctrlKey)&&e.key?.toLowerCase()==='k';if(!e.altKey&&(q||e.key==='/'&&!d.open&&!_C(e.target,'input,textarea,select,[contenteditable]')&&!$('dialog[open]'))){_8(e);d.open?d.close():j();}});k(readStore('cloudinfra-dark',!1)===!0);t.onclick=()=>{const v=!_0.classList.contains('dark');k(v);writeStore('cloudinfra-dark',v);};m.onclick=()=>U(m,'aria-expanded',$('.top-nav').classList.toggle('mobile-open'));$('.skip').onclick=e=>{_8(e);const x=$('#main');x?.focus();x?.scrollIntoView();};listen(_D,'change',e=>{if(e.target.matches('[data-check]')){checks[e.target.dataset.check]=e.target.checked;writeStore('cloudinfra-checks',checks)||toast(_iE()?'Storage unavailable — checkmarks kept for this session only':'浏览器存储不可用，勾选仅在本次会话保留');}});listen(_D,'click',async e=>{const r=_T(e,'[data-read]');if(r){const c=r.dataset.read,v=progress[c]=!progress[c],s=writeStore('cloudinfra-progress',progress),l=_iE(),a=B(c);_4(r,'done',v);r.textContent=_rdL(l,v);$('.sidebar').outerHTML=_sV(a.module,a.id);normalizeInternalLinks();l&&applyInfraLanguage('en');toast(s?v?l?'Reading progress saved':'已保存阅读进度':l?'Completion mark cleared':'已取消已读标记':l?'Updated for this session (storage unavailable)':'本次进度已更新，浏览器存储不可用');return;}const b=_T(e,'[data-copy-code]');if(!b)return;const l=_iE(),c=Q(_C(b,'.code-block'),'code').textContent;try{await navigator.clipboard.writeText(c);b.textContent=l?'Copied!':'已复制';toast(l?'Code copied to clipboard':'代码已复制');setTimeout(()=>{b.textContent=_iE()?'Copy':'复制代码';},1800);}catch{toast(l?'Clipboard unavailable — select code to copy':'无法访问剪贴板，请选中代码复制');}});`;
 const searchAcquisition='(siteSearchCache||(siteSearchCache=buildSiteSearchIndex()))';
 if(!vm.runInContext('rankSiteSearch.toString()',context).includes(searchAcquisition))throw Error('Ranking acquisition boundary changed');
 const rankOriginal=fn('rankSiteSearch');
 function articleOnlyComfort(comfortSrc){
  let s=comfortSrc;
  for(const id of ['rl-post-training','ppo-dpo-grpo','rl-rollout-engine','rl-verifier-sandbox']){
   const idx=metadata.articles.findIndex(a=>a.id===id);
   if(idx>=0)s=s.replace(',"'+id+'"',','+idx);
  }
  const _CA0="!#$%&'()*+,-./0123456789;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{}";
  const _eC1=ix=>ix<88?_CA0[ix]:'~'+_CA0[ix-88],_pNs=nums=>{let out='';for(let i=0;i<nums.length;){let j=i;while(j+1<nums.length&&nums[j+1]===nums[j]+1)j++;const rl=nums.slice(i,j+1).reduce((s,n)=>s+(n<88?1:2),0),rg=_eC1(nums[i])+' '+_eC1(nums[j]);if(rl>rg.length){out+=rg;i=j+1;}else{out+=_eC1(nums[i]);i++;}}return out;};
  s=s.replace(/\[(\d+(?:,\d+){5,})\]/g,(_,list)=>JSON.stringify(_pNs(list.split(',').map(Number))))
     .replace(/,"0[1-6]",/g,',')
     .replace(/,"\/(?:article|track)\/[a-z0-9-]+\/",(?=")/g,',')
     .replace('.map(([id,code,short,label,entry,r])=>{const a=r.map(i=>typeof i==="number"?articles[i].id:i);return{id,code,short,label,entry,ids:a.join(" "),groups:[{ids:a}]};})','.map(([id,short,label,r],i)=>{const a=_aL(r);return _D0("id|code|short|label|entry|ids|groups",[id,"0"+(i+1),short,label,i<3?"/article/"+a[0]+"/":"/track/"+id+"/",a.join(" "),[{ids:a}]]);})')
     .replace('\'<button type="button" class="infra-lang-btn" data-set-lang="zh">中文</button><button type="button" class="infra-lang-btn" data-set-lang="en">EN</button>\'','[["zh","中文"],["en","EN"]].map(([k,t])=>`<button type="button" class="infra-lang-btn" data-set-lang="${k}">${t}</button>`).join("")')
     .replace("'<a href=\"'+_eh('/courses/')+'\">剧场</a><a href=\"'+_eh('/labs/')+'\">实验</a><a href=\"'+_eh('/interview/')+'\">面试</a>'","[['courses','剧场'],['labs','实验'],['interview','面试']].map(([k,t])=>'<a href=\"'+_eh('/'+k+'/')+'\">'+t+'</a>').join('')");
  s=s.replace(/function readingToolbarHTML\(\)\{return'[^']*';\}/,'')
     .replace('_G=globalThis,','')
     .replace(/function initChapterCompass\([^)]*\)\{[^}]*\}/,'const initChapterCompass=()=>{};')
     .replace(/function initCollectionWorkbench\(\)\{[\s\S]*?return!1;\}/,'')
     .replace(/function initCodeBlockPolish\(a\)\{[^}]*\}/,'')
     .replace(/function resolveActivePillarId\(a\)\{[\s\S]*?return d==='ai'\?'ai':d==='agent'\?'agent':'cloud';\}/,"function resolveActivePillarId(a){return(a&&chapterToPillarMap.get(a))||_cleanP(_dP()).match(/^\\/track\\/(ai|agent)\\/?$/)?.[1]||'cloud';}")
     .replace("const e=x=>typeof x=='string'?x?x.split('\\n'):[]:x,b=x=>typeof x=='string'?x?x.split('\\n').map(r=>r.split('\\t')):[]:x","const e=x=>_1(x)?x?x.split('\\n'):[]:x,b=x=>_1(x)?e(x).map(r=>r.split('\\t')):x")
     .replace("if(ns&&f)for(const[k,v]of Object.entries(ns))if(!f[k])f[k]={subtitle:v};","if(ns&&f)for(const[k,v]of _t(ns))f[k]||={subtitle:v};")
     .replace('j=s=>({title:s[0],subtitle:s[1],steps:s[2].map(x=>({tab:x[0],badge:x[1],badgeTone:x[2],summary:x[3],metrics:b(x[4]),slots:b(x[5])}))})','j=s=>_D0("title|subtitle|steps",[s[0],s[1],s[2].map(x=>_D0("tab|badge|badgeTone|summary|metrics|slots",[...x.slice(0,4),b(x[4]),b(x[5])]))])')
     .replace('f[a]={subtitle:g[0],pain:e(g[1]),analogy:g[2]?{title:g[2][0],body:g[2][1]}:null,flowTitle:g[3],flowSteps:b(g[4]),calcTitle:g[5],calcIntro:g[6],calcHeaders:e(g[7]),calcRows:b(g[8]),calcTakeaway:g[9],qna:b(g[10])}','f[a]=_D0("subtitle|pain|analogy|flowTitle|flowSteps|calcTitle|calcIntro|calcHeaders|calcRows|calcTakeaway|qna",[g[0],e(g[1]),g[2]?{title:g[2][0],body:g[2][1]}:null,g[3],b(g[4]),g[5],g[6],e(g[7]),b(g[8]),g[9],b(g[10])])')
     .replace('{concept:gn[0],before:gn[1],trap:gn[2],breakthrough:gn[3],frontier:gn[4]}','_D0("concept|before|trap|breakthrough|frontier",gn)')
     .replace('{headline:pr[0],why:pr[1],analogy:pr[2],mapTitle:pr[3],headers:e(pr[4]),rows:b(pr[5]),notes:e(pr[6])}','_D0("headline|why|analogy|mapTitle|headers|rows|notes",[...pr.slice(0,4),e(pr[4]),b(pr[5]),e(pr[6])])')
     .replace('{title:wk[0],lead:wk[1],svg:wk[2],codeTitle:wk[3],code:wk[4],pillars:b(wk[5])}','_D0("title|lead|svg|codeTitle|code|pillars",[...wk.slice(0,5),b(wk[5])])')
     .replace('{titleEn:ep[0],dirTitleEn:ep[1],subtitleEn:ep[2],termsEn:b(ep[3]),interviewPitchEn:ep[4]?{questionEn:ep[4][0],pitchEn:ep[4][1],pitfallsEn:ep[4][2]}:null}','_D0("titleEn|dirTitleEn|subtitleEn|termsEn|interviewPitchEn",[...ep.slice(0,3),b(ep[3]),ep[4]?_D0("questionEn|pitchEn|pitfallsEn",ep[4]):null])')
     .replace("function ensureChapterCalculatorsLoaded(cb,a){const b=_gCC();if(b){cb?.(b);a?.(true);return;}if(_G.__infraChapterCalcsFailed){a?.(false);return;}const p=_ldS('calc','/chapter-calculators.js',_pm()?.calcHash,()=>_gCC(),()=>{_G.__infraChapterCalcsFailed=!0;});if(!p){a?.(false);return;}\np.then(ok=>{const api=_gCC();if(api)cb?.(api);a?.(!!(ok&&api));});}","function ensureChapterCalculatorsLoaded(cb,a){const b=_gCC();if(b)return cb?.(b),a?.(!0);if(_G.__infraChapterCalcsFailed)return a?.(!1);const p=_ldS('calc','/chapter-calculators.js',_pm()?.calcHash,getChapterCalculatorsApi,()=>{_G.__infraChapterCalcsFailed=!0;});p?p.then(o=>{const x=_gCC();x&&cb?.(x);a?.(!!(o&&x));}):a?.(!1);}")
     .replace("function _hBG(a){if(!Array.isArray(a)||beginnerGlossary.length)return;beginnerGlossary=a;for(const[term,cat,def,ch,inline]of a)_bGM.set(term,{term,cat,category:beginnerGlossaryCategories[cat],def,ch,inline});}","function _hBG(a){if(_w(a)&&!beginnerGlossary.length){beginnerGlossary=a;for(const r of a)_bGM.set(r[0],_D0('term|cat|category|def|ch|inline',[r[0],r[1],beginnerGlossaryCategories[r[1]],...r.slice(2)]));}}")
     .replace("function ensureChapterPackLoaded(a,cb){if(!a){cb?.(false);return;}if(_G.__infraLoadedChapterPacks?.[a]||Array.isArray(typeof fullSectionRewrites=='object'&&fullSectionRewrites?.[a])){cb?.(true);return;}if(_G.__infraFailedChapterPacks?.[a]){cb?.(false);return;}const p=_ldS('cp:'+a,'/chapter-packs/'+a+'.js',_pm()?.hashes?.[a],()=>_G.__infraLoadedChapterPacks?.[a],()=>{(_G.__infraFailedChapterPacks||={})[a]=!0;});if(!p){cb?.(false);return;}\np.then(ok=>cb?.(ok));}","function ensureChapterPackLoaded(a,cb){if(!a||_G.__infraFailedChapterPacks?.[a])return cb?.(!1);if(_G.__infraLoadedChapterPacks?.[a]||_w(fullSectionRewrites[a]))return cb?.(!0);const u='/chapter-packs/'+a+'.js',p=_ldS('cp:'+a,u,F($('link[href*=\"'+u+'?v=\"]'),'href')?.split('?v=')[1],()=>_G.__infraLoadedChapterPacks?.[a],()=>{(_G.__infraFailedChapterPacks||={})[a]=!0;});p?p.then(o=>cb?.(o)):cb?.(!1);}")
     .replace("function applyInfraLanguage(b){if(!_isFn(document.createElement))return;const c=b==='en';_dE.dataset.infraLang=b;_dE.lang=c?'en':'zh-CN';const d=getEnUiApi();if(d){d.applyInfraLanguage(b);return;}if(!c){delete _dE.dataset.enViewMode;ensureHeaderLangSwitch();syncSixLayerContinuationLabel('zh');return;}\nensureHeaderLangSwitch();syncSixLayerContinuationLabel('en');_eEU(a=>{if(getInfraLang()==='en')a.applyInfraLanguage('en');});}","function applyInfraLanguage(b){if(!_isFn(document.createElement))return;const c=b==='en',d=getEnUiApi();_dE.dataset.infraLang=b;_dE.lang=c?'en':'zh-CN';if(d)return d.applyInfraLanguage(b);if(!c)delete _dE.dataset.enViewMode;ensureHeaderLangSwitch();syncSixLayerContinuationLabel(c?'en':'zh');if(c)_eEU(a=>getInfraLang()==='en'&&a.applyInfraLanguage('en'));}")
     .replace("function initBilingualEngine(article,a){if(!_isFn(document.createElement))return;ensureHeaderLangSwitch();const b=getInfraLang();syncSixLayerContinuationLabel(b);if(b==='en'){_aIL('en');_eEU(()=>{_eEE(()=>{if(a?.aborted||getInfraLang()!=='en'){markInfraHydrated();return;}if(article)initChapterInterviewPitchCard(article,a);_aIL('en');markInfraHydrated();setTimeout(()=>{if(!a?.aborted&&getInfraLang()==='en')_aIL('en');},0);});});}else{if(article)initChapterInterviewPitchCard(article,a);_aIL('zh');markInfraHydrated();}\n}","function initBilingualEngine(article,a){if(!_isFn(document.createElement))return;ensureHeaderLangSwitch();const b=getInfraLang();syncSixLayerContinuationLabel(b);_aIL(b);if(b!=='en')return article&&initChapterInterviewPitchCard(article,a),markInfraHydrated();_eEU(()=>_eEE(()=>{if(!a?.aborted&&getInfraLang()==='en'){article&&initChapterInterviewPitchCard(article,a);_aIL('en');setTimeout(()=>!a?.aborted&&getInfraLang()==='en'&&_aIL('en'),0);}markInfraHydrated();}));}")
     .replace(/function _checkBootGlossaryUrl\(\)\{[\s\S]*?\},0\);\}/,"function _checkBootGlossaryUrl(){if(_G.__infraBootGlossaryChecked)return;const d=_L.search||'';if(!/(?:^|[?&])(?:glossary|toolkit|notebook|shortcuts|search)=/.test(d))return;_G.__infraBootGlossaryChecked=!0;const a=_3(d),e=a.get('glossary'),b=a.get('toolkit'),c=a.get('notebook'),k=a.get('shortcuts'),s=a.get('search');setTimeout(()=>{if(e!==null)openGlossaryDialog(e);else if(b&&/^(?:ai|cloud|frontier|scale)$/.test(b))openInfraToolkitDialog(b);else if(c!==null)openStudyNotebookDialog(c==='1'?'':c);else if(k==='1')openReaderShortcutsDialog();else if(s!==null){$('#search-open')?.click();const i=_sI();if(i&&s)i.value=s,i.dispatchEvent(new Event('input',{bubbles:!0}));}});}")
     .replace("function syncSixLayerContinuationLabel(e){const a=_qs('.reading-sequence-label');if(!a)return;const b=_cCP(_dP()),c=b?chapterToPillarMap.get(b):null,d=c?infraSixPillars.find(p=>p.id===c):null,f=c?infraPillarMetaEn[c]:null;if(d&&f)a.textContent=e==='en'?'Continue in Full-Stack Layer · '+f.title:'按六层全栈主线连续精读 · '+d.code+' '+d.label;}","function syncSixLayerContinuationLabel(e){const a=_qs('.reading-sequence-label'),c=a&&chapterToPillarMap.get(_cCP(_dP())),d=c&&infraSixPillars.find(p=>p.id===c),f=c&&infraPillarMetaEn[c];if(d&&f)a.textContent=e==='en'?'Continue in Full-Stack Layer · '+f.title:'按六层全栈主线连续精读 · '+d.code+' '+d.label;}")
     .replace("function setInfraLang(c){const b=c==='en'?'en':'zh';try{_lS('infraguide-lang',b);}catch{}\ntry{const d=new URL(location.href);if(b==='en')d.searchParams.set('lang','en');else d.searchParams.delete('lang');history.replaceState(history.state,'',d.pathname+d.search+d.hash);}catch{}if(b==='en'&&!(typeof infraEnglishEditions=='object'&&infraEnglishEditions)){_aIL('en');_eEE(()=>{if(getInfraLang()!=='en')return;const a=_qs('.doc-layout .article');if(a)initChapterInterviewPitchCard(a,comfortAbort?.signal);_aIL('en');});return;}\n_aIL(b);}","function setInfraLang(c){const b=c==='en'?'en':'zh';_lS('infraguide-lang',b);try{const d=new URL(location.href);b==='en'?d.searchParams.set('lang','en'):d.searchParams.delete('lang');history.replaceState(history.state,'',d.pathname+d.search+d.hash);}catch{}_aIL(b);if(b==='en'&&!infraEnglishEditions)_eEE(()=>{if(getInfraLang()==='en'){const a=_qs('.doc-layout .article');a&&initChapterInterviewPitchCard(a,comfortAbort?.signal);_aIL('en');}});}")
     .replace("function openInfraToolkitDialog(a='ai'){_remOp('toolkit');if(_iE()){_eEU(api=>api.openEnglishToolkitDialog(a));return;}_eCW(cw=>cw.openInfraToolkitDialog(a));}","function openInfraToolkitDialog(a='ai'){_remOp('toolkit');_iE()?_eEU(x=>x.openEnglishToolkitDialog(a)):_eCW(x=>x.openInfraToolkitDialog(a));}")
     .replace("function openGlossaryDialog(a=''){_remOp('glossary');if(_iE()){_eEU(api=>api.openEnglishGlossaryDialog(a));return;}if(!beginnerGlossary.length||!_isFn(_G.__infraOpenChineseGlossaryDialog)){ensureGlossaryDataLoaded(()=>openGlossaryDialog(a));return;}_G.__infraOpenChineseGlossaryDialog(a,Object.assign(_baseShardEnv(),{beginnerGlossary,beginnerGlossaryCategories}));}","function openGlossaryDialog(a=''){_remOp('glossary');_iE()?_eEU(x=>x.openEnglishGlossaryDialog(a)):!beginnerGlossary.length||!_isFn(_G.__infraOpenChineseGlossaryDialog)?ensureGlossaryDataLoaded(()=>openGlossaryDialog(a)):_G.__infraOpenChineseGlossaryDialog(a,_baseShardEnv());}")
     .replace('return Array.isArray(b)?{dirTitleEn:b[0],titleEn:b[1],subtitleEn:b[2]}:null;','return _w(b)?_D0("dirTitleEn|titleEn|subtitleEn",b):null;')
     .replace('fullSectionRewrites[a]=sr.map(r=>({gist:r[0],paras:e(r[1]),callout:r[2],...(r[3]?{table:{headers:e(r[3][0]),rows:b(r[3][1])}}:{}),...(r[4]?{lead:r[4]}:{})}));','fullSectionRewrites[a]=sr.map(r=>_z(_D0("gist|paras|callout",[r[0],e(r[1]),r[2]]),r[3]&&{table:_D0("headers|rows",[e(r[3][0]),b(r[3][1])])},r[4]&&{lead:r[4]}));')
     .replace('chapterQuizzes[a]=qz.map(q=>({q:q[0],opts:e(q[1]),ans:q[2],why:q[3]}));','chapterQuizzes[a]=qz.map(q=>_D0("q|opts|ans|why",[q[0],e(q[1]),q[2],q[3]]));')
     .replace("d=f&&chapterToPillarMap.has(f)?chapterToPillarMap.get(f):(b.startsWith('/module/')||b.startsWith('/track/')?resolveActivePillarId(null):null)","d=chapterToPillarMap.get(f)||(/^\\/(module|track)\\//.test(b)?resolveActivePillarId():null)")
     .replace("function getInfraLang(){try{const q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='zh'){try{_lS('infraguide-lang',q);}catch{}return q;}const a=_lG('infraguide-lang');if(a==='en'||a==='zh')return a;}catch{}return'zh';}","function getInfraLang(){try{const k='infraguide-lang',v=x=>x==='en'||x==='zh',q=_3(_L.search).get('lang');if(v(q))return _lS(k,q),q;const a=_lG(k);if(v(a))return a;}catch{}return'zh';}")
     .replace("if(a.dataset.sixPillarNavReady==='1'){syncSixPillarHeaderActive();return;}\na.dataset.sixPillarNav=a.dataset.sixPillarNavReady='1';","if(a.dataset.sixPillarNav==='1')return syncSixPillarHeaderActive();a.dataset.sixPillarNav=a.dataset.sixPillarNavReady='1';")
     .replace("const c=readStore('infraguide-reading',{large:!1,focus:!1});root.classList.toggle('reading-large',!!article&&c.large===!0);root.classList.toggle('reading-focus',!!article&&c.focus===!0);","const c=readStore('infraguide-reading',{});for(const k of['large','focus'])_4(root,'reading-'+k,!!(article&&c[k]===!0));")
     .replace("_G.__registerInfraInterviewBank=function(data)",'_G.__registerInfraInterviewBank=function(data)')
     .replace(/_G\.__registerInfraInterviewBank=function\(data\)\{[\s\S]*?\.then\(ok=>cb\?\.\(ok\)\);\}/,'')
     .replace(/,?\s*\b(cleanPillarChapterTitles|sinusoidalPositionDemoHTML):typeof \1(?:=='function'|!='undefined')\?\1:void 0/g,'')
     .replace(/([A-Za-z_$][\w$]*):typeof \1(?:=='function'|!='undefined')\?\1:void 0/g,'$1')
     .replace(/_gi=i=>document\.getElementById\(i\),_qs=s=>document\.querySelector\(s\),_ce=t=>document\.createElement\(t\),_sA=\(e,k,v\)=>e\?\.setAttribute\(k,v\),_cT=\(e,k,v\)=>e\?\.classList\?\.toggle\(k,v\),/,'')
     .replace(/_on=\(e,t,f,o\)=>e\?\.addEventListener\(t,f,o\),/,'')
     .replace("_dE=typeof document!='undefined'?document.documentElement:null,",'')
     .replace(/\b_dE\b/g,'_0')
     .replace(/\btypeof (plainChapterGuides|fullSectionRewrites|chapterQuizzes|plainDiagramGuides|conceptGenealogyCards)=='object'&&\1\b/g,'$1')
     .replace(/,_bGT=530/,'')
     .replace(/function canonicalChapterFromPath\(a\)\{[\s\S]*?return t\?[^;]+;\}/,"function canonicalChapterFromPath(a){const b=_cleanP(a);return _mA(b)||trackDefinitions[b.match(/^\\/track\\/(cloud|ai|agent)\\/?$/)?.[1]]?.start||'';}")
     .replace(/moduleToPillarMap=\{[^}]+\}/,"moduleToPillarMap=_v(modules.map(m=>[m.id,{foundation:'systems',network:'systems','cloud-data':'data',practice:'agent'}[m.id]||m.track]))")
     .replace("typeof infraChapterPackManifest=='object'&&infraChapterPackManifest",'infraChapterPackManifest')
     .replace(/,_pm=\(\)=>infraChapterPackManifest/,'')
     .replace(/\|\|_pm\(\)\?\.(?:briefs\?\.\[a\]|d)/g,'')
     .replace(/_pm\(\)\?\./g,'infraChapterPackManifest.')
     .replace("_isObj=x=>!!x&&typeof x=='object',",'')
     .replace(/\b_isObj\(/g,'_6(')
     .replace(/,_eCW=c=>ensureCollectionWorkbenchLoaded\(c\),_eEU=c=>ensureEnglishUiLoaded\(c\),_aIL=l=>applyInfraLanguage\(l\),_eCC=\(a,c\)=>ensureChapterCalculatorsLoaded\(a,c\),_eEE=c=>ensureEnglishEditionsLoaded\(c\),_gCC=\(\)=>getChapterCalculatorsApi\(\),_cCP=p=>canonicalChapterFromPath\(p\),_dP=\(\)=>documentPathname\(\)/,'')
     .replace(/\b_eCW\(/g,'ensureCollectionWorkbenchLoaded(').replace(/\b_eEU\(/g,'ensureEnglishUiLoaded(').replace(/\b_aIL\(/g,'applyInfraLanguage(').replace(/\b_eCC\(/g,'ensureChapterCalculatorsLoaded(').replace(/\b_eEE\(/g,'ensureEnglishEditionsLoaded(').replace(/\b_gCC\(\)/g,'getChapterCalculatorsApi()').replace(/\b_cCP\(/g,'canonicalChapterFromPath(').replace(/\b_dP\(\)/g,'documentPathname()')
     .replace('let comfortAbort,collectionAbort;','let comfortAbort;')
     .replace('collectionAbort?.abort();','')
     .replace("getInfraEnglishEditions:()=>typeof infraEnglishEditions=='object'?infraEnglishEditions:_G.infraEnglishEditions","getInfraEnglishEditions:()=>infraEnglishEditions||_G.infraEnglishEditions")
     .replace("getArticles:()=>typeof articles!='undefined'?articles:void 0","getArticles:()=>articles")
     .replace("getLearningProfiles:()=>typeof learningProfiles!='undefined'?learningProfiles:void 0","getLearningProfiles:()=>learningProfiles")
     .replace("if(article||documentPathname()==='/outline/')ensureEnglishEditionsLoaded();","ensureEnglishEditionsLoaded();")
     .replace("if(_G.__infraBootGlossaryChecked||typeof location!=='object')return;","if(_G.__infraBootGlossaryChecked)return;")
     .replace(/,0\)/g,')')
     .replace('({infraPillarMetaEn,buildEnglishMicroSim,buildEnglishScenarioQuiz,liveCalcEnSpecs,syncSidebarEnglish}=_euA);','[infraPillarMetaEn,buildEnglishMicroSim,buildEnglishScenarioQuiz,liveCalcEnSpecs,syncSidebarEnglish]="infraPillarMetaEn|buildEnglishMicroSim|buildEnglishScenarioQuiz|liveCalcEnSpecs|syncSidebarEnglish".split("|").map(k=>_euA[k]);')
     .replace("const g=_gi('search-input'),d=_gi('search-open'),i=_gi('search-dialog');","const g=_sI(),d=$('#search-open'),i=_sD();")
     .replace("_on(a,'click',()=>window.scrollTo({top:0,behavior:'smooth'}));_on(window,'scroll',b,{passive:!0});document.body.appendChild(a);sharedBackToTopBtn=a;b();","a.onclick=()=>_W.scrollTo({top:0,behavior:'smooth'});Y(_W,'scroll',b,{passive:!0});_D.body.appendChild(sharedBackToTopBtn=a);b();")
     .replace("if(sharedBackToTopBtn||!document.body||!_isFn(document.body.appendChild)||!_isFn(window.addEventListener))return;","if(sharedBackToTopBtn||!document.body)return;")
     .replace("if(b==='en'&&!(typeof infraEnglishEditions=='object'&&infraEnglishEditions))","if(b==='en'&&!infraEnglishEditions)")
     .replace("if(typeof infraEnglishEditions=='object'&&infraEnglishEditions){cb?.();return;}if(_6(_G.infraEnglishEditions)){try{infraEnglishEditions=_G.infraEnglishEditions;}catch{}cb?.();return;}","if(infraEnglishEditions||=_G.infraEnglishEditions){cb?.();return;}")
     .replace("if(typeof infraEnglishEditions=='object'&&infraEnglishEditions?.[a])return infraEnglishEditions[a];","if(infraEnglishEditions?.[a])return infraEnglishEditions[a];")
     .replace("beginnerGlossaryCategories=['系统与算力','云网络与存储','容器与K8s','交付与稳定性','模型与算子','并行与分布式训练','大模型推理','Agent与工作流']","beginnerGlossaryCategories='系统与算力|云网络与存储|容器与K8s|交付与稳定性|模型与算子|并行与分布式训练|大模型推理|Agent与工作流'.split('|')")
     .replace(/,_isFn=f=>typeof f=='function'/,'')
     .replace(/\b_isFn\(/g,'_5(')
     .replace(/\b_gi\(/g,'J(').replace(/\b_qs\(/g,'$(').replace(/\b_ce\(/g,'C(').replace(/\b_sA\(/g,'U(').replace(/\b_cT\(/g,'_4(').replace(/\b_on\(/g,'Y(')
     .replace(/if\(!article\)\{root\.classList\.remove\('reading-controls-ready'\);[\s\S]*?_checkBootGlossaryUrl\(\);return;\}/,'if(!article)return;')
     .replace(/,isModuleRoute=!pendingChId&&[^;]+,needWorkbench=isModuleRoute&&[^;]+;/,';')
     .replace(/const isModuleRoute=!pendingChId&&[^;]+;const needWorkbench=isModuleRoute&&[^;]+;/,'')
     .replace("if(b||a||needWorkbench){root.classList.add('reading-controls-ready');let g=(b?1:0)+(a?1:0)+(needWorkbench?1:0);const d=()=>{if(--g===0)initReadingComfort();};if(b)ensureChapterPackLoaded(pendingChId,d);if(a)ensureChapterCalculatorsLoaded(null,d);if(needWorkbench)ensureCollectionWorkbenchLoaded(d);return;}","if(b||a){root.classList.add('reading-controls-ready');let g=(b?1:0)+(a?1:0);const d=()=>{if(--g===0)initReadingComfort();};if(b)ensureChapterPackLoaded(pendingChId,d);if(a)ensureChapterCalculatorsLoaded(null,d);return;}");
   {
    const parseObjLit=inner=>{
     const parts=[];let cur='',dep=0;
     for(let i=0;i<inner.length;i++){const ch=inner[i];if(ch==='('||ch==='{'||ch==='[')dep++;else if(ch===')'||ch==='}'||ch===']')dep--;if(ch===','&&dep===0){if(cur.trim())parts.push(cur.trim());cur='';}else cur+=ch;}
     if(cur.trim())parts.push(cur.trim());
     const out=[];
     for(const m of parts){const cl=m.indexOf(':');if(cl<0)out.push([m,m]);else out.push([m.slice(0,cl).trim(),m.slice(cl+1).trim()]);}
     return out;
    };
    const packObjLit=inner=>{const kv=parseObjLit(inner);return'_D0('+JSON.stringify(kv.map(x=>x[0]).join('|'))+',['+kv.map(x=>x[1]).join(',')+'])';};
    const unifiedEnv=new Map(),skipEnv=new Set(['plainModuleGuides','interviewBankData','ensureInterviewBankLoaded','initCodeBlockPolish']);
    const addEnv=inner=>{for(const[k,v]of parseObjLit(inner))if(!skipEnv.has(k)&&!unifiedEnv.has(k))unifiedEnv.set(k,v);};
    const bseM=s.match(/function _baseShardEnv\(\)\{return\{([\s\S]*?)\n\};\}/);
    if(bseM)addEnv(bseM[1]);
    addEnv('beginnerGlossary,beginnerGlossaryCategories');
    const tag='Object.assign(_baseShardEnv(),{';let p0=0;
    while((p0=s.indexOf(tag,p0))!==-1){
     let p=p0+tag.length,dep=1;
     for(;p<s.length&&dep>0;p++){if(s[p]==='{')dep++;else if(s[p]==='}')dep--;}
     if(dep===0&&s[p]===')'){
      addEnv(s.slice(p0+tag.length,p-1));
      s=s.slice(0,p0)+'_baseShardEnv()'+s.slice(p+1);p0+='_baseShardEnv()'.length;
     }else p0+=tag.length;
    }
    if(bseM)s=s.replace(/function _baseShardEnv\(\)\{return\{[\s\S]*?\n\};\}/,'function _baseShardEnv(){return _D0('+JSON.stringify([...unifiedEnv.keys()].join('|'))+',['+[...unifiedEnv.values()].join(',')+']);}');
    for(const lit of[
     '{tab:x[0],badge:x[1],badgeTone:x[2],summary:x[3],metrics:b(x[4]),slots:b(x[5])}',
     '{subtitle:g[0],pain:e(g[1]),analogy:g[2]?{title:g[2][0],body:g[2][1]}:null,flowTitle:g[3],flowSteps:b(g[4]),calcTitle:g[5],calcIntro:g[6],calcHeaders:e(g[7]),calcRows:b(g[8]),calcTakeaway:g[9],qna:b(g[10])}',
     '{concept:gn[0],before:gn[1],trap:gn[2],breakthrough:gn[3],frontier:gn[4]}',
     '{headline:pr[0],why:pr[1],analogy:pr[2],mapTitle:pr[3],headers:e(pr[4]),rows:b(pr[5]),notes:e(pr[6])}',
     '{title:wk[0],lead:wk[1],svg:wk[2],codeTitle:wk[3],code:wk[4],pillars:b(wk[5])}',
     '{titleEn:ep[0],dirTitleEn:ep[1],subtitleEn:ep[2],termsEn:b(ep[3]),interviewPitchEn:ep[4]?{questionEn:ep[4][0],pitchEn:ep[4][1],pitfallsEn:ep[4][2]}:null}'
    ])s=s.replace(lit,packObjLit(lit.slice(1,-1)));
    s=s.replace('mountArticleComfortSession({article,root,signal,initChapterCompass,initTrackEntryCockpit,initBilingualEngine})','mountArticleComfortSession('+packObjLit('article,root,signal,initChapterCompass,initTrackEntryCockpit,initBilingualEngine')+')')
       .replace(/function getCollectionWorkbenchApi\(\)\{if\(_cwA\)return _cwA;if\(!_5\(_G\.__infraBuildCollectionWorkbench\)\)return null;_cwA=(_G\.__infraBuildCollectionWorkbench\(_baseShardEnv\(\)\));return _cwA;\}/,'const _bA=k=>_5(_G[_I0+"Build"+k])?_G[_I0+"Build"+k](_baseShardEnv()):null;function getCollectionWorkbenchApi(){return _cwA||=_bA("CollectionWorkbench");}')
       .replace(/function getChapterCalculatorsApi\(\)\{if\(_ccA\)return _ccA;if\(!_5\(_G\.__infraBuildChapterCalculators\)\)return null;_ccA=(_G\.__infraBuildChapterCalculators\(_baseShardEnv\(\)\));return _ccA;\}/,'function getChapterCalculatorsApi(){return _ccA||=_bA("ChapterCalculators");}')
       .replace(/function getEnUiApi\(\)\{if\(_euA\)return _euA;if\(!_5\(_G\.__infraBuildEnUi\)\)return null;_euA=(_G\.__infraBuildEnUi\(_baseShardEnv\(\)\));(\[infraPillarMetaEn[^;]+;)return _euA;\}/,'function getEnUiApi(){if(!_euA&&(_euA=_bA("EnUi")))$2return _euA;}')
       .replace(/function ensureEnglishUiLoaded\(cb\)\{const b=getEnUiApi\(\);if\(b\)\{cb\?\.\(b\);return;\}\s*_ldS\('enUi','\/i18n-en-ui\.js',infraChapterPackManifest\.enUiHash,\(\)=>getEnUiApi\(\)\)\?\.then\(\(\)=>\{const a=getEnUiApi\(\);if\(a\)cb\?\.\(a\);\}\);\}/,'function ensureEnglishUiLoaded(cb){const b=getEnUiApi();b?cb?.(b):_ldS("enUi","/i18n-en-ui.js",infraChapterPackManifest.enUiHash,getEnUiApi)?.then(o=>o&&cb?.(getEnUiApi()));}')
       .replace(/function ensureCollectionWorkbenchLoaded\(cb\)\{const a=getCollectionWorkbenchApi\(\);if\(a\)\{cb\?\.\(a\);return;\}\s*_ldS\('cw','\/collection-workbench\.js',infraChapterPackManifest\.cwHash,\(\)=>getCollectionWorkbenchApi\(\),/,'function ensureCollectionWorkbenchLoaded(cb){const a=getCollectionWorkbenchApi();if(a)return cb?.(a);_ldS("cw","/collection-workbench.js",infraChapterPackManifest.cwHash,getCollectionWorkbenchApi,')
       .replace("if(beginnerGlossary.length){cb?.();return;}if(_w(_G.__infraBeginnerGlossary)){_hBG(_G.__infraBeginnerGlossary);cb?.();return;}","if(!beginnerGlossary.length&&_w(_G.__infraBeginnerGlossary))_hBG(_G.__infraBeginnerGlossary);if(beginnerGlossary.length)return cb?.();")
       .replace("if(!a){cb?.(false);return;}","if(!a)return cb?.(!1);")
        .replace(/function _ldS\(e,c,b,f,d\)\{[\s\S]*?return p;\}/,"function _ldS(e,c,b,f,d){if(_nD()||!_D.head)return null;let p=_sPr.get(e);return p||(_sPr.set(e,p=new Promise(a=>_D.head.appendChild(_z(C('script'),{src:hostedPath(c)+(b?'?v='+b:''),async:!0,onload:()=>a(!!f()),onerror:()=>{_sPr.delete(e);d?.();a(!1);}})))),p);}")
        .replace(/function initSearchGlossaryHook\(\)\{[\s\S]*?b=!1;\}\);\}/,"function initSearchGlossaryHook(){const g=_sI(),d=$('#search-open'),i=_sD();if(!g||g.dataset.searchLazyBound)return;g.dataset.searchLazyBound='1';let c=null,b=!1;const f=a=>{if(a&&a!==_D.body&&!i?.contains?.(a))c=a;},h=()=>ensureCollectionWorkbenchLoaded(w=>w.initSearchGlossaryHook?.());Y(d,'click',()=>(f(d),h()));Y(_D,'keydown',e=>{if(!e.altKey&&((e.metaKey||e.ctrlKey)&&e.key?.toLowerCase()==='k'||e.key==='/')&&!i?.open)f(_D.activeElement||d),h();},!0);Y(g,'focus',h,{once:!0});Y(i,'click',e=>{if(_T(e,'a[href]'))b=!0;});Y(i,'close',()=>{const a=c;c=null;!b&&a?.isConnected&&a.focus?.({preventScroll:!0});b=!1;});}")
        .replace(/function initBackToTopButton\(\)\{[\s\S]*?b\(\);\}/,"function initBackToTopButton(){if(sharedBackToTopBtn||!_D.body)return;const e=_iE(),a=_z(C('button'),{type:'button',className:'back-to-top-btn',title:e?'Back to top':'回到顶部',textContent:'↑',onclick:()=>_W.scrollTo({top:0,behavior:'smooth'})}),b=()=>_4(a,'is-visible',(_W.scrollY||0)>420);U(a,'aria-label',e?'Back to top of page':'回到页面顶部');Y(_W,'scroll',b,{passive:!0});_D.body.appendChild(sharedBackToTopBtn=a);b();}")
        .replace(/function ensureHeaderLangSwitch\(\)\{[\s\S]*?'aria-pressed',String\(a\)\);\}\);\}/,"function ensureHeaderLangSwitch(){if(_nD())return;const c=J('search-open'),f=c?.parentElement||$('.top-actions, header .topbar-inner, header');if(!f)return;let d=$('.infra-lang-switch');if(!d){d=_z(C('div'),{className:'infra-lang-switch',innerHTML:[['zh','中文'],['en','EN']].map(([k,t])=>'<button type=\"button\" class=\"infra-lang-btn\" data-set-lang=\"'+k+'\">'+t+'</button>').join('')});U(d,'role','group');c?c.before(d):f.prepend(d);}if(!d.dataset.langBound){d.dataset.langBound='1';Y(d,'click',e=>{const a=_T(e,'[data-set-lang]');a&&setInfraLang(a.dataset.setLang);});}const g=getInfraLang();U(d,'aria-label',g==='en'?'Language':'语言切换');W(d,'[data-set-lang]').forEach(b=>{const a=b.dataset.setLang===g;_4(b,'is-active',a);U(b,'aria-pressed',''+a);});}")
        .replace(/function syncSixPillarHeaderActive\(\)\{[\s\S]*?\}\}\}/,"function syncSixPillarHeaderActive(){const c=$('header .top-nav');if(!c||c.dataset.sixPillarNav!=='1')return;const b=_cleanP(documentPathname()),f=canonicalChapterFromPath(b),d=chapterToPillarMap.get(f)||(/^\\/(module|track)\\//.test(b)?resolveActivePillarId():null);W(c,'a').forEach(a=>{const g=a.dataset.pillarNav,e=!g&&_cleanP(new URL(a.href,location.href).pathname);_4(a,'active',g?g===d:e!=='/'&&b.startsWith(e));});}")
        .replace(/function initReadingComfort\(\)\{[\s\S]*?_checkBootGlossaryUrl\(\);\}/,"function initReadingComfort(){if(_nD())return;comfortAbort?.abort();initSixPillarHeaderNav();syncSixPillarHeaderActive();initSearchGlossaryHook();initBackToTopButton();const article=$('.doc-layout .article');if(getInfraLang()==='en'){ensureEnglishUiLoaded();ensureEnglishEditionsLoaded();}const c=readStore('infraguide-reading',{});for(const k of['large','focus'])_4(_0,'reading-'+k,!!(article&&c[k]===!0));if(!article)return;const p=canonicalChapterFromPath(documentPathname()),b=p&&!_G.__infraLoadedChapterPacks?.[p]&&!_w(fullSectionRewrites[p])&&!_G.__infraFailedChapterPacks?.[p],a=!_ccA&&!_G.__infraChapterCalcsFailed&&!_5(_G.__infraBuildChapterCalculators);_0.classList.add('reading-controls-ready');if(b||a){let g=+!!b+!!a;const d=()=>{--g||initReadingComfort();};b&&ensureChapterPackLoaded(p,d);a&&ensureChapterCalculatorsLoaded(null,d);return;}const signal=(comfortAbort=new AbortController()).signal,e=getChapterCalculatorsApi();e?.mountArticleComfortSession?e.mountArticleComfortSession(_D0('article|root|signal|initChapterCompass|initTrackEntryCockpit|initBilingualEngine',[article,_0,signal,initChapterCompass,initTrackEntryCockpit,initBilingualEngine])):initBilingualEngine(article,signal);_checkBootGlossaryUrl();}");
   }
  return s;
 }
  const _modIdx0=new Map(metadata.modules.map((m,i)=>[m.id,i])),_artIdx0=new Map(metadata.articles.map((a,i)=>[a.id,i]));
  const sugRows=searchSuggestions.map(s=>{
   if(s.type==='article'&&s.id.startsWith('article:')&&!s.anchor){const ai=_artIdx0.get(s.id.slice(8)),a=ai!==void 0?metadata.articles[ai]:null;if(a&&s.titleText===a.title&&s.module===a.module&&s.number===a.number&&s.path==='/article/'+a.id+'/')return'@'+ai+'\t'+s.desc;}
   if(s.type==='knowledge'&&s.id.startsWith('knowledge:')&&!s.number){const sl=s.id.slice(10),mi=_modIdx0.get(s.module);if(mi!==void 0&&s.path==='/module/'+s.module+'/'&&s.anchor==='knowledge-'+sl)return'#'+sl+'\t'+mi+'\t'+s.titleText+'\t'+s.desc;}
   throw Error('unexpected searchSuggestion shape '+s.id);
  }).join('\n');
  let packArtStr=v=>v;
  function serializeMetadataForRuntime(meta){
   const modIdx=new Map(meta.modules.map((m,i)=>[m.id,i]));
   const artIdx=new Map(meta.articles.map((a,i)=>[a.id,i]));
   const artsSorted=[...meta.articles].map((a,i)=>[a.id,i]).sort((x,y)=>y[0].length-x[0].length);
   const _CA="!#$%&'()*+,-./0123456789;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{}";
   const packId=id=>artIdx.has(id)?artIdx.get(id):id;
   const _eCh1=ix=>ix<88?_CA[ix]:'~'+_CA[ix-88];
   const packChs=ids=>{const nums=ids.map(id=>{const ix=artIdx.get(id);if(ix===void 0||ix>=88+_CA.length)throw Error('bad art idx '+id);return ix;});let out='';for(let i=0;i<nums.length;){let j=i;while(j+1<nums.length&&nums[j+1]===nums[j]+1)j++;const rl=nums.slice(i,j+1).reduce((s,n)=>s+(n<88?1:2),0),rg=_eCh1(nums[i])+' '+_eCh1(nums[j]);if(rl>rg.length){out+=rg;i=j+1;}else{out+=_eCh1(nums[i]);i++;}}return out;};
   const lpBlob=Object.entries(meta.learningProfiles).map(([k,p])=>{
    let pvI=-1,pvS='';const vis=[];
    const evCol=p.gateEvidence.map(ev=>{
     if(typeof ev!=='string'||!ev.startsWith('goal-evidence-'))throw Error('bad ev '+ev);
     const rest=ev.slice(14),hit=artsSorted.find(([aid])=>rest.startsWith(aid+'-'));
     if(!hit)throw Error('no art for ev '+ev);
     const[aid,ix]=hit,suf=rest.slice(aid.length+1);
     if(!/^[a-z0-9-]+$/.test(suf))throw Error('bad ev suf '+suf);
     if(!vis.includes(aid))vis.push(aid);
     let m=0,bm=0;while(m<pvS.length&&m<suf.length&&pvS[m]===suf[m]&&m<42){m++;if(suf[m-1]==='-')bm=m;}pvS=suf;
     const ps=bm>=3?';'+String.fromCharCode(48+bm)+suf.slice(bm):suf;
     if(ix!==pvI){pvI=ix;return'@'+_eCh1(ix)+ps;}
     return ps;
    }).join('|');
    if(JSON.stringify(vis)!==JSON.stringify(p.gateChapters))throw Error('gateChapters order mismatch '+k);
    const row=[k,p.track,p.label,packChs(p.targets),packChs(p.route),evCol];
    if(row.some(x=>/[\t\n\r]/.test(String(x))))throw Error('tab/nl in lp');
    return row.join('\t');
   }).join('\n');
   let _pMi=-1,_pSeq=0,_pAid='';
   const artBlob=meta.articles.map(a=>{let k=0,bk=0;while(k<_pAid.length&&k<a.id.length&&_pAid[k]===a.id[k]&&k<42){k++;if(a.id[k-1]==='-')bk=k;}_pAid=a.id;const idCol=bk>=3?';'+String.fromCharCode(48+bk)+a.id.slice(bk):a.id,mi=modIdx.get(a.module),mn=meta.modules[mi].n,rest=a.number.startsWith(mn+'.')?a.number.slice(mn.length+1):'',isSeq=/^[0-9]+$/.test(rest),seq=isSeq?+rest:0,miCol=mi===_pMi?'':mi,nmCol=isSeq?(miCol===''&&seq===_pSeq+1?'':'~'+seq):a.number;_pMi=mi;_pSeq=seq;const sp=a.title.split('：'),cv=!Object.hasOwn(meta.conceptDirectoryTitles,a.id)?'':meta.conceptDirectoryTitles[a.id]===sp[0]?'1':sp[1]&&meta.conceptDirectoryTitles[a.id]===sp[1]?'2':meta.conceptDirectoryTitles[a.id],row=a.group!==undefined?[idCol,miCol,nmCol,a.title,cv,a.group]:cv?[idCol,miCol,nmCol,a.title,cv]:[idCol,miCol,nmCol,a.title];if(row.some(x=>/[\t\n\r]/.test(String(x))))throw Error('tab/nl in art');return row.join('\t');}).join('\n');
   const crsBlob=Object.entries(meta.courseReadingStages).map(([k,v])=>{if(v.some(([l])=>/[:|]/.test(l)))throw Error('sep in crs');return k+'\t'+v.map(([l,ids])=>l+':'+packChs(ids)).join('|');}).join('\n');
   const rccGrouped={};
   for(const [k,ids] of Object.entries(meta.readerConceptChapterIndex)){
    const dot=k.indexOf('.'),g=modIdx.get(k.slice(0,dot)),sub=k.slice(dot+1);
    if(g===void 0)throw Error('unknown rcc mod '+k);
    (rccGrouped[g]||(rccGrouped[g]=[])).push(sub+(ids.length?':'+packChs(ids):''));
   }
   const rccBlob=Object.entries(rccGrouped).map(([g,arr])=>{let p='';return g+'\t'+arr.map(e=>{const cl=e.indexOf(':'),sub=cl<0?e:e.slice(0,cl),rest=cl<0?'':e.slice(cl);let i=0,bi=0;while(i<p.length&&i<sub.length&&p[i]===sub[i]&&i<42){i++;if(sub[i-1]==='-')bi=i;}p=sub;return(bi>=3?';'+String.fromCharCode(48+bi)+sub.slice(bi):sub)+rest;}).join('|');}).join('\n');
   const ltkBlob=Object.entries(meta.legacyTrackKnowledgeAnchors).map(([k,v])=>{let p='';return k+'\t'+v.map(s=>{let i=0,bi=0;while(i<p.length&&i<s.length&&p[i]===s[i]&&i<42){i++;if(s[i-1]==='-')bi=i;}p=s;return bi>=3?';'+String.fromCharCode(48+bi)+s.slice(bi):s;}).join('|');}).join('\n');
   const cdgPacked=Object.entries(meta.conceptDirectoryGroups).map(([k,v])=>packId(k)+'\t'+v).join('\n');
   const lasPacked=Object.entries(meta.legacyArticleSectionAnchors).map(([k,v])=>{const pairs=Object.entries(v).map(([a,b])=>{if(/[:|\t\n\r]/.test(a+b))throw Error('bad las '+a);return a+':'+b;});return packId(k)+'\t'+pairs.join('|');}).join('\n');
   const lgdPacked=Object.entries(meta.legacyGpuDemoTargets).map(([k,v])=>k+'\t'+packId(v)).join('\n');
   const qlaPacked=Object.entries(meta.quantizationLegacyAnchors).map(([k,v])=>{if(/[\t\n\r]/.test(k+v))throw Error('bad qla '+k);return k+'\t'+v;}).join('\n');
   const modBlob=meta.modules.map(m=>{const row=[m.id,m.n,m.name,m.track];if(row.some(x=>/[\t\n\r]/.test(String(x))))throw Error('tab/nl in mod');return row.join('\t');}).join('\n');
   const tdExact=Object.entries(meta.trackDefinitions).every(([k,t])=>JSON.stringify(meta.modules.filter(m=>m.track===k).map(m=>m.id))===JSON.stringify(t.modules));
   if(!tdExact)throw Error('td modules mismatch');
   const tdBlob=Object.entries(meta.trackDefinitions).map(([k,t])=>[k,t.label,artIdx.get(t.start)].join('\t')).join('\n');
   const valStrs=[];
   const collectVals=v=>{if(typeof v==='string')valStrs.push(v);else if(Array.isArray(v))v.forEach(collectVals);else if(v&&typeof v==='object')Object.values(v).forEach(collectVals);};
   const avSlim=JSON.parse(JSON.stringify(meta.attentionValidation));avSlim.report.attention.weights=0;avSlim.report.attention.output=0;
   const _tB=s=>{let b=Buffer.byteLength(s);for(let i=0;i<s.length;i++){const c=s[i];if(c==='\\'||c==='`'||(c==='$'&&s[i+1]==='{')||c==='\r')b++;else if(c==='\0'||c==='\u2028'||c==='\u2029')b+=3;}return b;};
   collectVals([modBlob,lpBlob,artBlob,sugRows,crsBlob,rccBlob,ltkBlob,cdgPacked,lasPacked,lgdPacked,meta.trainingDirectoryGroupTitles.join('\n'),tdBlob,qlaPacked,JSON.stringify(avSlim)]);
   const _aCh=idx=>String.fromCharCode(256+idx);
   let artRank=valStrs.join('\0');
   if(/[\u0100-\u07ff]/.test(artRank))throw Error('Unexpected U+0100..U+07FF in runtime metadata');
   const ngCounts=new Map();
   for(let i=0;i<artRank.length;i++){
    for(let L=1;L<=26&&i+L<=artRank.length;L++){
     const g=artRank.slice(i,i+L);
     if(/["\\`\0\x01\r\x7f\u0100-\u07ff]/.test(g))break;
     if(_tB(g)>=3)ngCounts.set(g,(ngCounts.get(g)||0)+1);
    }
   }
   for(const m of artRank.matchAll(/\/article\/|article:|section-|-?[A-Za-z]{8,18}-?/g)){const w=m[0];if(!/["\\`\0\x01\r\x7f\u0100-\u07ff]/.test(w))ngCounts.set(w,(ngCounts.get(w)||0)+1);}
   const _sepB=s=>s.length>=1&&s.length<=9&&!/[\ud800-\udfff]/.test(s)?0:1;
   const allArtCand=[...ngCounts.entries()].filter(([,c])=>c>=2).map(([ph,c])=>{const b=_tB(ph);return{ph,b,score:c*(b-2)-(b+_sepB(ph))};}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
   let artPool=[...allArtCand.filter(x=>x.ph.length>4).slice(0,5000),...allArtCand.filter(x=>x.ph.length<=4)].sort((a,b)=>b.score-a.score);
   const artDict=[];
   while(artDict.length<1350&&artPool.length){
    const checkN=Math.min(artPool.length,240);
    let bestIdx=-1,bestNet=0;
    for(let k=0;k<checkN;k++){
     const it=artPool[k];
     let hits=0,pos=0;
     while((pos=artRank.indexOf(it.ph,pos))!==-1){hits++;pos+=it.ph.length;}
     const net=hits*(it.b-2)-(it.b+_sepB(it.ph));
     it.score=net;
     if(net>bestNet){bestNet=net;bestIdx=k;}
    }
    if(bestIdx<0){
     if(artPool.length<=checkN)break;
     artPool.splice(0,checkN);
     continue;
    }
    const best=artPool[bestIdx].ph;
    artPool.splice(bestIdx,1);
    artRank=artRank.split(best).join(_aCh(artDict.length));
    artDict.push(best);
    if(artDict.length%6===0)artPool=artPool.filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
   }
   packArtStr=v=>typeof v==='string'?artDict.reduce((s,ph,idx)=>s.split(ph).join(_aCh(idx)),v):Array.isArray(v)?v.map(packArtStr):(v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,packArtStr(x)])):v);
   const lines=[
    'const _t=Object.entries,_v=Object.fromEntries,_w=Array.isArray,_z=Object.assign,_9=JSON.parse,_S0=(s,d="|")=>s.split(d),_E=(a,f)=>a.forEach(f),_N0=(a,x)=>a.includes(x),_D0=(k,v)=>_v(_S0(k).map((s,i)=>[s,v[i]])),_fC=(p,s)=>s[0]===";"?p.slice(0,s.charCodeAt(1)-48)+s.slice(2):s,_AD='+JSON.stringify(artDict.join('`'))+'.split("`"),Z=v=>(_w(v)?v[0]:v).replace(/[\\x02-\\x08\\x0b\\x0c\\x0e-\\x1f\\x7f\\u0100-\\u07ff]/g,c=>{let k=c.charCodeAt(0);k=k>255?k-228:k>31?27:k>13?k-5:k>10?k-4:k-2;return _AD[k]=Z(_AD[k]);}),Z1=(s,f)=>_S0(Z(s),"\\n").map(r=>f(_S0(r,"\\t"))),Z2=(s,f)=>_v(Z1(s,f));',
    'const modules=Z1('+JSON.stringify(packArtStr(modBlob))+',r=>_D0(Z('+JSON.stringify(packArtStr("id|n|name|track"))+'),r)),_u0=modules;',
    'let _mI=0,_nS=0,_aP="";const conceptDirectoryTitles={},articles=Z1('+JSON.stringify(packArtStr(artBlob))+',r=>{const id=_aP=_fC(_aP,r[0]);if(r[1])_mI=+r[1],_nS=0;const m=_u0[_mI],nm=!r[2]?m.n+"."+(++_nS):r[2][0]==="~"?(_nS=+r[2].slice(1),m.n+"."+_nS):r[2],o=_D0(Z('+JSON.stringify(packArtStr("id|module|number|title"))+'),[id,m.id,nm,r[3]]);if(r[4])conceptDirectoryTitles[id]=r[4]==="1"||r[4]==="2"?_S0(r[3],"：")[+r[4]-1]:r[4];if(r[5])o.group=+r[5];return o;}),_a=articles;',
    "const _aI=i=>_a[+i]?.id||i,_cX=c=>c-33-(c>34)-(c>58)-(c>92)-(c>96)-(c>124),_rC=(s,k)=>s[k]==='~'?[88+_cX(s.charCodeAt(k+1)),k+2]:[_cX(s.charCodeAt(k)),k+1],_aL=s=>{const o=[];for(let i=0;i<s.length;){const[a,n]=_rC(s,i);if(s[n]===' '){const[b,m]=_rC(s,n+1);for(let x=a;x<=b;x++)o.push(_a[x].id);i=m;}else{o.push(_a[a].id);i=n;}}return o;};"
   ];
   for(const [name,value] of Object.entries(meta)){
    if(name==='modules'||name==='articles')continue;
    if(name==='courseReadingStages'){
     lines.push('const courseReadingStages=Z2('+JSON.stringify(packArtStr(crsBlob))+',([k,v])=>[k,_S0(v).map(x=>{const[l,c]=_S0(x,":");return[l,_aL(c)];})]);');
    }else if(name==='learningProfiles'){
     lines.push('const learningProfiles=Z2('+JSON.stringify(packArtStr(lpBlob))+',([k,tr,lb,t,r,e])=>{const g=[];let c="",p="";return[k,_D0(Z('+JSON.stringify(packArtStr("track|label|targets|route|gateEvidence|gateChapters"))+'),[tr,lb,_aL(t),_aL(r),_S0(e).map(x=>{if(x[0]==="@"){const[i,n]=_rC(x,1);c=_a[i].id;_N0(g,c)||g.push(c);x=x.slice(n);}return Z('+JSON.stringify(packArtStr("goal-evidence-"))+")+c+\"-\"+(p=_fC(p,x));}),g])];});");
    }else if(name==='readerConceptChapterIndex'){
     lines.push('const readerConceptChapterIndex=_v(Z1('+JSON.stringify(packArtStr(rccBlob))+',([m,v])=>{let p="";const g=_u0[+m].id;return _S0(v).map(e=>{const[s,c]=_S0(e,":");return[g+"."+(p=_fC(p,s)),_aL(c||"")];});}).flat());');
    }else if(name==='conceptDirectoryTitles'){
     const rest=Object.fromEntries(Object.entries(value).filter(([k])=>!artIdx.has(k)));
     if(Object.keys(rest).length)lines.push('_z(conceptDirectoryTitles,'+JSON.stringify(rest)+');');
    }else if(name==='conceptDirectoryGroups'){
     lines.push('const conceptDirectoryGroups=Z2('+JSON.stringify(packArtStr(cdgPacked))+',([k,v])=>[_aI(k),v]);');
    }else if(name==='legacyArticleSectionAnchors'){
     lines.push('const legacyArticleSectionAnchors=Z2('+JSON.stringify(packArtStr(lasPacked))+',([k,v])=>[_aI(k),_v(_S0(v).map(x=>_S0(x,":")))]);');
    }else if(name==='legacyGpuDemoTargets'){
     lines.push('const legacyGpuDemoTargets=Z2('+JSON.stringify(packArtStr(lgdPacked))+',([k,v])=>[k,_aI(v)]);');
    }else if(name==='legacyTrackKnowledgeAnchors'&&Object.values(value).every(v=>Array.isArray(v)&&v.every(s=>typeof s==='string'&&!s.includes('|')&&s[0]!==';'))){
     lines.push('const legacyTrackKnowledgeAnchors=Z2('+JSON.stringify(packArtStr(ltkBlob))+',([k,v])=>{let p="";return[k,v?_S0(v).map(s=>p=_fC(p,s)):[]];});');
    }else if(name==='trackDefinitions'){
     lines.push('const trackDefinitions=Z2('+JSON.stringify(packArtStr(tdBlob))+',([k,lb,s])=>[k,_D0(Z('+JSON.stringify(packArtStr("label|modules|start"))+'),[lb,_u0.filter(m=>m.track===k).map(m=>m.id),_a[+s].id])]);');
    }else if(name==='trainingDirectoryGroupTitles'){
     lines.push('const trainingDirectoryGroupTitles=_S0(Z('+JSON.stringify(packArtStr(value.join('\n')))+'),"\\n");');
    }else if(name==='quantizationLegacyAnchors'){
     lines.push('const quantizationLegacyAnchors=Z2('+JSON.stringify(packArtStr(qlaPacked))+',r=>r);');
    }else if(name==='attentionValidation'){
     lines.push('const attentionValidation=_9(Z('+JSON.stringify(packArtStr(JSON.stringify(avSlim)))+'));');
    }else{
     lines.push('const '+name+'='+JSON.stringify(value)+';');
    }
   }
   return lines.join('\n')+'\n';
  }
  const serializedMeta=serializeMetadataForRuntime(metadata);
  if(searchCatalogAsset.url!==assetPublicPath+'search-catalog.'+searchCatalogAsset.sha256.slice(0,12)+'.json')throw Error('unexpected catalog url '+searchCatalogAsset.url);
  const runtimePrefix=compactRuntimePrefix([
   '(()=>{\n\'use strict\';\n',
   serializedMeta,
   "const _aV=attentionValidation.report.attention,_G=globalThis,_W=window,_S=localStorage,_D=document,_L=location,$=s=>_D.querySelector(s),_0=_D.documentElement,_1=x=>typeof x==='string',_5=x=>typeof x==='function',_6=x=>!!x&&typeof x==='object',_U=a=>[...new Set(a)],_2=Number.isFinite,_iI=Number.isInteger,_iS=Number.isSafeInteger,_rA=x=>requestAnimationFrame(x),_pS={preventScroll:!0},_bI={behavior:'instant'},_sp=(s,c)=>{const i=s.indexOf(c);return i<0?[s,'']:[s.slice(0,i),s.slice(i)];},_sC=s=>s.replace(/([\\u3400-\\u9fff])([a-z0-9])/gi,'$1 $2').replace(/([a-z0-9])([\\u3400-\\u9fff])/gi,'$1 $2'),_3=s=>new URLSearchParams(s),_4=(e,k,v)=>e?.classList?.toggle(k,v),_8=e=>e?.preventDefault?.(),_b=decodeURIComponent,_c=(u,b)=>new URL(u,b),_f=v=>readerInternalHref(v),_m=(s,r)=>learningContextHref(s,r),_K=a=>chapterReadingContext(a),_V=i=>readingArticleURL(i),_T=(e,s)=>e?.target?.closest?.(s),_Z=(s,p)=>s.startsWith(p),_p=learningProfiles,_q=trackDefinitions,_x=Object.keys,_pK=p=>_x(_p).find(k=>_p[k]===p),_I1=k=>_G[_I0+k],_gS=(k,a,v=!0)=>((_G[_I0+k]||={})[a]=v),_nD=()=>!_5(_D.createElement),_tC=(e,v)=>e.textContent=v,_iH=(e,v)=>e.innerHTML=v,_A=Object.hasOwn,_C=(e,s)=>e?.closest?.(s),Q=(e,s)=>e?.querySelector?.(s),W=(e,s)=>e?.querySelectorAll?.(s),U=(e,k,v)=>e?.setAttribute?.(k,v),F=(e,k)=>e?.getAttribute?.(k),Y=(e,t,f,o)=>e?.addEventListener(t,f,o),C=t=>_D.createElement(t),J=i=>_D.getElementById(i),B=id=>_a.find(a=>a.id===id),_M=id=>_u0.find(m=>m.id===id);\n",
   "const infraBasePath=F($('base'),'href')||'/',_bP=infraBasePath.replace(/\\/$/,''),_I0='__infra',_hI=()=>{const h=_L.hash;if(h&&!_Z(h,'#/'))try{return _b(h.slice(1))}catch{}},_cF=(a,p='')=>'<div class=\"calc-fields\">'+a.map(([k,l,m,s,v])=>`<label>${l}<input id=\"${p+k}\" type=\"number\" min=\"${m}\" step=\"${s}\" value=\"${escapeHTML(v)}\"></label>`).join('')+'</div>',_cO=a=>'<div class=\"calc-output\">'+a.map(([v,l])=>`<div><strong>${v}</strong><small>${l}</small></div>`).join('')+'</div>',_mA=(s,k='article')=>s.match(RegExp((k[0]==='^'?'^\\\\/':'\\\\/')+k.replace(/^\\^/,'')+'\\\\/([a-z0-9-]+)\\\\/?$'))?.[1],_rdL=(e,d)=>d?e?'✓ Completed · Click to undo':'✓ 已读 · 点击取消':e?'Mark as Completed':'标记为已读',_oD=a=>{let d=!1;for(let b=a;b;b=b.parentElement)if(b.tagName==='DETAILS'&&!b.open)b.open=d=!0;let c=Q(a,':scope > details.article-case');if(c&&!c.open)c.open=d=!0;return d;};\n",
   fn('escapeHTML'),fn('trainingEscape'),
   "// Sharing keeps the canonical deployment origin and project prefix, including in local preview.\nconst publicSiteOrigin=(()=>{try{const c=new URL(document.querySelector('link[rel=canonical]').href);return c.origin+c.pathname.replace(/\\/(?:(?:article|track)\\/[^/]+\\/?)?$/,'')}catch{return location.origin}})();\n",
   names.map(fn).join(''),"const _sP=sinusoidalPositionPair,_sV=sidebarView;{const r=[0,1,2,3].map(p=>attentionExample(p,!0,!1));_aV.weights=r.map(x=>x.weights);_aV.output=r.map(x=>x.output);}const articleURL=id=>hostedPath('/article/'+id+'/'),learningProfileRoute=profile=>profile.route,_rO=k=>{const v=readStore(k,{});return _6(v)&&!_w(v)?v:{};};\n",
   "let progress=_rO('cloudinfra-progress'),checks=_rO('cloudinfra-checks'),searchIndex=-1,searchItems=[],toastTimer,currentPath='';\n",
   (()=>{
    const pm=json('infraChapterPackManifest');let B121='';
    for(let k=1;k<=126;k++)if(k!==10&&k!==13&&k!==36&&k!==92&&k!==96)B121+=String.fromCharCode(k);
    if(B121.length!==121)throw Error('B121 len');
    for(let i=0;i<121;i++){const v=B121.charCodeAt(i)-1;if(v-(v>8)-(v>11)-(v>34)-(v>90)-(v>94)!==i)throw Error('B121 index formula '+i);}
    const hx=[pm.enHash,pm.enUiHash,pm.glHash,pm.cwHash,pm.calcHash];
    if(hx.some(h=>!/^[0-9a-f]{12}$/.test(h))||!/^[0-9a-f]{64}$/.test(searchCatalogAsset.sha256))throw Error('bad pm hash');
    let N=BigInt('0x1'+version+searchCatalogAsset.sha256+hx.join('')),enc='';while(N>0n){enc=B121[Number(N%121n)]+enc;N/=121n;}
    const pmExpr='(()=>{let n=0n;for(let c of`'+enc+'`){let v=c.charCodeAt(0)-1;n=n*121n+BigInt(v-(v>8)-(v>11)-(v>34)-(v>90)-(v>94));}let h=n.toString(16).slice(1),g=i=>h.slice(128+i*12,140+i*12);return[h.slice(0,64),h.slice(64,128),_D0("enHash|enUiHash|glHash|cwHash|calcHash",[0,1,2,3,4].map(g))];})()';
    return 'const plainChapterGuides={},fullSectionRewrites={},chapterQuizzes={},plainDiagramGuides={},conceptGenealogyCards={};globalThis.__infraArticleIds=_a.map(a=>a.id);const[staticReadingVersion,_cH,infraChapterPackManifest]='+pmExpr+';';
   })(),
   "var infraEnglishEditions=globalThis.infraEnglishEditions;",
   articleOnlyComfort(readSource('dist/reading-comfort.js')),
   "// Module field-map widgets are explicitly unsupported on the article path.\nfunction initFieldConceptMaps(){if(document.querySelector('[data-field-map]'))throw Error('unsupported article field map');}\n",
   searchFunctions.map(n=>n==='rankSiteSearch'?rankOriginal:fn(n)).join(''),"const _rS=rankSiteSearch;\n",
   'const routingGrams=t=>{const w=Math.min(3,t.length),l=t.length-w;return w?_U([0,l>>1,l].map(i=>t.slice(i,i+w))):[];},routingBucket=(g,c)=>{let h=2166136261;for(const x of g)h=Math.imul(h^x.charCodeAt(0),16777619);return(h>>>0)%c;};\nfunction restoreSearchEntry(p){let{segments:g,order:o,...e}=p,t=searchPlainText(e.title),N=_g,a=N(t),b=N(e.desc+" "+(e.tags||[]).join(" ")),s=g.map(({proseNorm:m,proseRanges:r,...x})=>{let n=N(x.text),q=m??n;if(r){let w=n.split(" "),c=[];for(let i=0;i<r.length;i+=2)c.push(w.slice(r[i],r[i+1]).join(" "));q=c.join(" ");}return _z(x,_D0("proseNorm|norm|headingNorm|conceptNorm",[q,N(x.heading+" "+x.text),N(x.heading),N(x.conceptTitle||"")]));});return _z(e,_D0("titleText|titleNorm|descNorm|segments|allNorm|order",[t,a,b,s,[a,b,...s.map(x=>x.norm)].join(" "),o]));}',
   'const _sD=()=>$("#search-dialog"),_sI=()=>$("#search-input"),_sSt=()=>$("#search-status"),_sRs=()=>$("#search-results");',
   ([fn('clearSearchSelection'),fn('renderSearch'),own('reader-glue.js')
    .replace('__SEARCH_SUGGESTIONS__','Z1('+JSON.stringify(packArtStr(sugRows))+',p=>{if(p[0][0]==="@"){const a=_a[+p[0].slice(1)];return _D0("id|type|titleText|desc|module|number|path",["article:"+a.id,"article",a.title,p[1],a.module,a.number,"/article/"+a.id+"/"]);}const s=p[0].slice(1),m=_u0[+p[1]].id;return _D0("id|type|titleText|desc|module|path|anchor",["knowledge:"+s,"knowledge",p[2],p[3],m,"/module/"+m+"/","knowledge-"+s]);})'),
    'const _sr=search;\nfunction bindApplicationEvents(){\n'+glue+'\n}\n'].join('\n'))
    .replace(/\$\(['"]#search-input['"]\)\.addEventListener\(/g,'listen(_sI(),')
    .replace(/\$\(['"]#search-dialog['"]\)\.addEventListener\(/g,'listen(_sD(),')
    .replace(/\$\(['"]#search-dialog['"]\)/g,'_sD()')
    .replace(/\$\(['"]#search-input['"]\)/g,'_sI()')
    .replace(/\$\(['"]#search-status['"]\)/g,'_sSt()')
    .replace(/\$\(['"]#search-results['"]\)/g,'_sRs()'),
   fn('followCourseRedirect')
  ].join('\n'));
  const packedPrefix=(()=>{
   const adTag='_AD=',spTag='.split("`"),Z=';
   const adS=runtimePrefix.indexOf(adTag),spS=runtimePrefix.indexOf(spTag,adS);
   if(adS<0||spS<0)return runtimePrefix;
   const dict=JSON.parse(runtimePrefix.slice(adS+adTag.length,spS)).split('`');
   const _dCh=idx=>String.fromCharCode(256+idx);
   const codeStart=runtimePrefix.indexOf('const infraBasePath=',spS);
   if(codeStart<0)return runtimePrefix;
   const codeSeg=runtimePrefix.slice(codeStart)
    .replace(/for\(let node=target;node;node=node\.parentElement\)if\(node\.tagName==='DETAILS'\)node\.open=true;\s*const child=target\.querySelector\?\.\(':scope > details\.article-case'\);\s*if\(child\)child\.open=true;/,'_oD(target);')
    .replace(/let opened=false;\s*for\(let node=target;node;node=node\.parentElement\)if\(node\.tagName==='DETAILS'&&!node\.open\)\{node\.open=true;opened=true;\}\s*const child=target\??\.querySelector\?\.\(':scope > details\.article-case'\);\s*if\(child&&!child\.open\)\{child\.open=true;opened=true;\}\s*if\(!engaged&&\(opened\|\|forceScroll\)\)/,'if(!engaged&&(_oD(target)||forceScroll))')
    .replace("const hashAt=href.indexOf('#'),fragment=hashAt<0?'':href.slice(hashAt),withoutHash=hashAt<0?href:href.slice(0,hashAt);\nconst queryAt=withoutHash.indexOf('?'),pathname=queryAt<0?withoutHash:withoutHash.slice(0,queryAt);\nconst query=new URLSearchParams(queryAt<0?'':withoutHash.slice(queryAt+1));","const[withoutHash,fragment]=_sp(href,'#'),[pathname,_q0]=_sp(withoutHash,'?'),query=_3(_q0.slice(1));")
    .replace("const A=Array.isArray,","const ")
    .replace(/\bA\((h|v|sr|qz)\)/g,'_w($1)')
    .replace(/\((?:_G|globalThis)\.__infra([A-Za-z0-9_]+)\|\|=\{\}\)\[([A-Za-z_$][\w$]*)\]=(!0|true);/g,'_gS("$1",$2);')
    .replace(/\((?:_G|globalThis)\.__infra([A-Za-z0-9_]+)\|\|=\{\}\)\[([A-Za-z_$][\w$]*)\]=([^;]+);/g,'_gS("$1",$2,$3);')
    .replace("__registerInfraChapterPack=function(a,p)","__registerInfraChapterPack=(a,p)=>")
    .replace("function update(){","const update=()=>{")
    .replace(/const kv=document\.getElementById\('kv-demo'\);\s*if\(kv\)\{[\s\S]*?calculate\(\);\}/,m=>m.replace(/\bcalculate\b/g,'_cK'))
    .replace(/\battentionValidation\.report\.attention\b/g,'_aV')
    .replace(/\bsidebar\(/g,'sidebarView(')
    .replace(/\.replace\(\/\(\[\\u3400-\\u9fff\]\)\(\[(?:A-Za-z0-9|a-z0-9)\]\)\/g,'\$1 \$2'\)\.replace\(\/\(\[(?:A-Za-z0-9|a-z0-9)\]\)\(\[\\u3400-\\u9fff\]\)\/g,'\$1 \$2'\)/g,'')
    .replace("String(value||'').replace(/<[^>]*>/g,' ')","_sC(String(value||'').replace(/<[^>]*>/g,' ')")
    .replace(".replace(/\\s+/g,' ').trim();}",").replace(/\\s+/g,' ').trim();}")
    .replace("String(value||'').normalize('NFKC').toLowerCase()","_sC(String(value||'').normalize('NFKC').toLowerCase())")
    .replace("const n=key[1]==='x'?parseInt(key.slice(2),16):parseInt(key.slice(1),10);","const n=+(key[1]==='x'?'0'+key.slice(1):key.slice(1));")
    .replace("if(typeof location==='undefined')return null;","")
    .replace("location.pathname?.match(/\\/roadmap\\/([a-z-]+)\\/?$/)?.[1]",'_mA(location.pathname||"","roadmap")')
    .replace(/function toast\(msg\)\{[^}]*\}/,"function toast(m){const t=$('#toast');t.textContent=m;_4(t,'show',!0);clearTimeout(toastTimer);toastTimer=setTimeout(()=>_4(t,'show',!1),2200)}")
    .replace(/if\(location\.hash&&!location\.hash\.startsWith\('#\/'\)\)requestAnimationFrame\(\(\)=>\{\s*let targetId;try\{targetId=decodeURIComponent\(location\.hash\.slice\(1\)\);\}catch\{return;\}\s*reveal\(document\.getElementById\(targetId\),false\);\s*\}\);/,"const _hi=_hI();if(_hi)_rA(()=>reveal(J(_hi),!1));")
    .replace("current={id:article.id,module:article.module,title,entries:[]};","current=_D0('id|module|title|entries',[article.id,article.module,title,[]]);")
    .replace("const overview=track==='ai'?","const _nA=topicArticles.length,_nP=topicArticles.filter(a=>a.module==='practice').length,overview=track==='ai'?")
    .replace("${topicArticles.filter(a=>a.module!=='practice').length} 章${topicArticles.some(a=>a.module==='practice')?' + 1 实战':''}","${_nA-_nP} 章${_nP?' + 1 实战':''}")
    .replaceAll("${topicArticles.length}","${_nA}")
    .replace("width:${read/topicArticles.length*100}%","width:${read/_nA*100}%")
    .replace("return group.title?'<section class=\"directory-group side-directory-group\" data-directory-group=\"'+group.id+'\" aria-label=\"'+trainingEscape(group.title)+'\"><h3 class=\"side-group\">'+trainingEscape(group.title)+'</h3><div class=\"directory-group-items\">'+entries+'</div></section>':entries;","if(!group.title)return entries;const _gT=trainingEscape(group.title);return`<section class=\"directory-group side-directory-group\" data-directory-group=\"${group.id}\" aria-label=\"${_gT}\"><h3 class=\"side-group\">${_gT}</h3><div class=\"directory-group-items\">${entries}</div></section>`;")
    .replace("current.entries.push({article,label:chapterDirectoryTitle(article),fullTitle:article.title});","current.entries.push(article);")
    .replace(/\(\{\s*article\s*,\s*label\s*,\s*fullTitle\s*\}\)\s*=>\s*\{\s*const\s+selected\s*=\s*article\.id\s*===\s*current\s*\?\s*'class="current" aria-current="page"'\s*:\s*''\s*;\s*return\s*`<a href="\$\{readingArticleURL\(article\.id\)\}" title="\$\{trainingEscape\(fullTitle\)\}" \$\{selected\}>\$\{article\.number\} \$\{trainingEscape\(label\)\}\$\{progress\[article\.id\]\?'<span class="read-mark">✓<\/span>':''\}<\/a>`;\s*\}/,'_a=>`<a href="${readingArticleURL(_a.id)}" title="${trainingEscape(_a.title)}" ${_a.id===current?\'class="current" aria-current="page"\':""}>${_a.number} ${trainingEscape(chapterDirectoryTitle(_a))}${progress[_a.id]?\'<span class="read-mark">✓</span>\':""}</a>`')
    .replace("const candidates=[...terms].sort((a,b)=>b.length-a.length).map(t=>searchFind(lower,t)).filter(i=>i>=0);\n const at=candidates[0]??0;","const at=[...terms].sort((a,b)=>b.length-a.length).map(t=>searchFind(lower,t)).find(i=>i>=0)??0;")
    .replace("/[a-z0-9_.-]/i.test(plain[start])&&/[a-z0-9_.-]/i.test(plain[start-1])","/^[a-z0-9_.-]{2}/i.test(plain.slice(start-1))")
    .replace(/const shell=\$\('#app'\),path=documentPathname\(\);\s*if\(shell\?\.getAttribute\?\.\('data-static-path'\)!==path\)return false;\s*if\((?:typeof staticReadingVersion==='undefined'\|\|)?shell\.getAttribute\('data-static-version'\)!==staticReadingVersion\)return false;\s*const parts=path\.split\('\/'\)\.filter\(Boolean\),id=shell\.getAttribute\('data-static-article'\);/,"const shell=$('#app'),path=documentPathname(),_sG=k=>F(shell,'data-static-'+k);if(_sG('path')!==path||_sG('version')!==staticReadingVersion)return false;const parts=path.split('/').filter(Boolean),id=_sG('article');")
    .replace(/function learningGoalChapterNav\(a\)\{[\s\S]*?<\/nav>';\s*\}/,"function learningGoalChapterNav(a){const p=selectedLearningProfile();if(!p)return'';const id=_pK(p),r=p.route,i=r.indexOf(a.id),g=p.gateChapters.includes(a.id),ev=learningGoalEvidenceReturn(a.id,p),rL=(h,t)=>'<a href=\"/roadmap/'+id+'/#'+h+'\">'+t+'</a>',gN=(l,b)=>'<nav class=\"goal-reading-nav\" aria-label=\"当前岗位'+l+'\">'+b+'</nav>',gR=ev?'<a href=\"'+ev+'\">回到本项验收 →</a>':rL('goal-gate','回到这条路线的交付题 →');if(i<0)return g?gN('验收','<span>“'+p.label+'”的验收对照</span>'+gR):'';const pv=B(r[i-1]),nx=B(r[i+1]),gL=!nx&&!ev?rL('goal-gate','打开这条路线的交付题 →'):g?gR:'';return gN('路线','<span>正在按“'+p.label+'”学习 · '+(i+1)+' / '+r.length+'</span>'+rL('learning-goal','查看这条路线')+gL+[[pv,'← 上一章：',''],[nx,'本路线下一章：',' →']].map(([x,c,d])=>x?'<a href=\"'+readingArticleURL(x.id)+'\">'+c+x.number+' '+x.title+d+'</a>':'').join(''));}")
    .replace(/function learningContextHref\(href\)\{([\s\S]*?)function practiceArticleForContext/,(_,body)=>'function learningContextHref(href){const _kG="goal",_kT="track",_kR="returnGoal",_kF="fromConcept";'+body.replace("const profile=selectedLearningProfile(),explicitGoal=query.has('goal');","const profile=selectedLearningProfile(),_gK=profile&&_pK(profile),_mT=x=>modules.some(m=>m.id===x&&m.track===profile.track),explicitGoal=query.has('goal');").replace(/Object\.keys\(learningProfiles\)\.find\(\s*(?:key|id)\s*=>\s*learningProfiles\[(?:key|id)\]\s*===\s*profile\)/g,'_gK').replace(/modules\.some\(m=>m\.id===(moduleId|fromField)&&m\.track===profile\.track\)/g,'_mT($1)').replace(/'goal'/g,'_kG').replace(/'track'/g,'_kT').replace(/'returnGoal'/g,'_kR').replace(/'fromConcept'/g,'_kF')+'function practiceArticleForContext')
    .replace("const enTitle=en&&(globalThis.infraEnglishEditions?.[a.id]?.titleEn||globalThis.__infraEnChapterBriefs?.[a.id]?.[1]);","const enTitle=en&&getChapterEnBrief(a.id)?.titleEn;")
    .replace("function openSearch(){_sD().showModal();_sI().setAttribute('aria-expanded','true');_sI().value='';search();_sI().focus()}","function openSearch(){const i=_sI();_sD().showModal();U(i,'aria-expanded','true');i.value='';search();i.focus()}")
    .replace("<strong>${siteSearchHighlight(r.titleText,r.terms)}</strong><p>${siteSearchHighlight(r.excerpt,r.terms)}</p>","${[['strong',r.titleText],['p',r.excerpt]].map(([t,v])=>`<${t}>${siteSearchHighlight(v,r.terms)}</${t}>`).join('')}")
    .replace("if(_enR&&typeof applyInfraLanguage==='function')applyInfraLanguage('en');","if(_enR)applyInfraLanguage('en');")
    .replace("$('#main')?.focus();$('#main')?.scrollIntoView()","{const m=$('#main');m?.focus();m?.scrollIntoView()}")
    .replace("typeof learningContextHref==='function'?learningContextHref(normalized):normalized",'learningContextHref(normalized)')
    .replace(/const width=demo\.querySelector\('\[data-pe-width\]'\),pair=demo\.querySelector\('\[data-pe-pair\]'\);\s*const position=demo\.querySelector\('\[data-pe-position\]'\),chart=demo\.querySelector\('\[data-pe-chart\]'\);\s*const reading=demo\.querySelector\('\[data-pe-reading\]'\);/,"const[width,pair,position,chart,reading]='width|pair|position|chart|reading'.split('|').map(k=>demo.querySelector('[data-pe-'+k+']'));")
    .replace(/pair\.innerHTML=sinusoidalPositionOptions\(width\.value==='8'\?8:4\);\s*pair\.value=String\(Math\.min\(prevPair,\(width\.value==='8'\?8:4\)\/2-1\)\);/,"const _d0=width.value==='8'?8:4;pair.innerHTML=sinusoidalPositionOptions(_d0);pair.value=''+(Math.min(prevPair,_d0/2-1));")
    .replace(/\(r\.previous\?'<a data-reading-direction="previous"[\s\S]*?完成跨章推演<\/a>'\)\+'<\/nav>';/,"[['previous','← 上一篇',r.previous,'route','← 开始之前','本方向的整体路线'],['next','下一篇 →',r.next,'synthesis','串起整条主线 →','完成跨章推演']].map(([d,s,p,k,f,t])=>p?'<a data-reading-direction=\"'+d+'\" href=\"'+articleURL(p.id)+'\"><small>'+s+'</small>'+p.number+' '+p.title+'</a>':'<a href=\"/roadmap/?track='+r.track+'#'+k+'-'+r.track+'\"><small>'+f+'</small>'+t+'</a>').join('')+'</nav>';")
    .replace(/if\(path==='\/start\/'\|\|path==='\/start'\)return ?'\/'\+search\+hash;/,"if(/^\\/start\\/?$/.test(path))return'/'+search+hash;const _dH=()=>{try{return decodeURIComponent(hash.slice(1))}catch{}};")
    .replace("let anchor;try{anchor=decodeURIComponent(hash.slice(1));}catch{return null;}","const anchor=_dH();if(anchor===void 0)return null;")
    .replace("const legacyPractice=path==='/module/practice/'||path==='/module/practice';","const legacyPractice=/^\\/module\\/practice\\/?$/.test(path);")
    .replace(/let anchor=hash\.slice\(1\);\s*try\{anchor=decodeURIComponent\(anchor\)\}catch\{return null\}/,"let anchor=_dH();if(anchor===void 0)return null;")
    .replace(/return ?'\/article\/'\+destination\+'\/'\+\(query\.toString\(\)\?'\?'\+query\.toString\(\):''\)\+'#'\+target;/,"const _qS=query.toString();return'/article/'+destination+'/'+(_qS?'?'+_qS:'')+'#'+target;")
    .replace("typeof staticReadingVersion==='undefined'||",'')
    .replace(/typeof location==='undefined'\?'':/g,'')
    .replace('return {perToken,perRequestGiB:perToken*tokens/2**30,totalGiB:total/2**30};','return _D0("perToken|perRequestGiB|totalGiB",[perToken,perToken*tokens/2**30,total/2**30]);')
    .replace('return {frequency,angle,sine:Math.sin(angle),cosine:Math.cos(angle)};','return _D0("frequency|angle|sine|cosine",[frequency,angle,Math.sin(angle),Math.cos(angle)]);')
    .replace('return {success:good/total*100,remaining:allowed-bad,burn:bad/allowed};','return _D0("success|remaining|burn",[good/total*100,allowed-bad,bad/allowed]);')
    .replace(/<label><input type="checkbox" data-causal\$\{initCausal\?' checked':''\}> \$\{en\?'Apply Causal Mask':'使用因果掩码'\}<\/label><label><input type="checkbox" data-future\$\{initFuture\?' checked':''\}> \$\{en\?'Perturb Pos 3 Value V → \[999, −999\]':'把位置 3 的 V 改为 \[999, −999\]'\}<\/label>/,'${[["causal",initCausal,en?"Apply Causal Mask":"使用因果掩码"],["future",initFuture,en?"Perturb Pos 3 Value V → [999, −999]":"把位置 3 的 V 改为 [999, −999]"]].map(([k,v,t])=>`<label><input type="checkbox" data-${k}${v?" checked":""}> ${t}</label>`).join("")}')
    .replace(/const causal=panel\.querySelector\('\[data-causal\]'\),future=panel\.querySelector\('\[data-future\]'\);\s*const weights=panel\.querySelector\('\.attention-weights'\),output=panel\.querySelector\('\.attention-output'\);/,"const[causal,future,weights,output]='[data-causal]|[data-future]|.attention-weights|.attention-output'.split('|').map(s=>panel.querySelector(s));")
    .replace("const link=document.createElement('a');link.href=url;link.download='infraguide-'+a.id+'-notes.txt';","const link=_z(C('a'),{href:url,download:'infraguide-'+a.id+'-notes.txt'});")
    .replace(",link=document.createElement('a');link.href=url;link.download='infraguide-'+a.id+'-notes.txt';",",link=_z(C('a'),{href:url,download:'infraguide-'+a.id+'-notes.txt'});")
    .replace(/results\.push\(\{\.\.\.e,titlePhraseStart:Number\(e\.titleNorm\.startsWith\(query\)\),headingExact:Number\(tier===4&&segment\.headingNorm===query\),path:e\.path\+\(segment\?\.query\?'\?'\+segment\.query:''\),anchor,tier,titleCoverage:coverage\(e\.titleNorm\),descCoverage:coverage\(e\.descNorm\),phraseMatch:Number\(searchContains\(segment\?\.norm\|\|e\.allNorm,query\)\),matchLabel:label,excerpt:siteSearchExcerpt\(excerptText,terms\),terms\}\);/,"results.push(_z({...e},_D0('titlePhraseStart|headingExact|path|anchor|tier|titleCoverage|descCoverage|phraseMatch|matchLabel|excerpt|terms',[+(e.titleNorm.startsWith(query)),+(tier===4&&segment.headingNorm===query),e.path+(segment?.query?'?'+segment.query:''),anchor,tier,coverage(e.titleNorm),coverage(e.descNorm),+(searchContains(segment?.norm||e.allNorm,query)),label,siteSearchExcerpt(excerptText,terms),terms])));")
    .replace("dark?(en?'Switch to light mode':'切换浅色模式'):(en?'Switch to dark mode':'切换深色模式')","(en?'Switch to '+(dark?'light':'dark')+' mode':'切换'+(dark?'浅':'深')+'色模式')")
    .replace("if(r){progress[r.dataset.read]=!progress[r.dataset.read];const saved=writeStore('cloudinfra-progress',progress);r.classList.toggle('done',progress[r.dataset.read]);const _enR=typeof getInfraLang==='function'&&getInfraLang()==='en';r.textContent=progress[r.dataset.read]?(_enR?'✓ Completed · Click to undo':'✓ 已读 · 点击取消'):(_enR?'Mark as Completed':'标记为已读');const a=articles.find(a=>a.id===r.dataset.read);","if(r){const _rId=r.dataset.read,_rOn=progress[_rId]=!progress[_rId],saved=writeStore('cloudinfra-progress',progress),_enR=_iE(),a=B(_rId);r.classList.toggle('done',_rOn);r.textContent=_rdL(_enR,_rOn);")
    .replace("toast(saved?(progress[a.id]?","toast(saved?(_rOn?")
    .replace("ranked.length?'找到 '+ranked.length+' 项'+(ranked.length>24?'，先显示前24项；可补充关键词缩小范围。':''):'没有找到匹配内容。'","(n=>n?'找到 '+n+' 项'+(n>24?'，先显示前24项；可补充关键词缩小范围。':''):'没有找到匹配内容。')(ranked.length)")
    .replace(/\$\((['"][^'"]+['"])\)\.setAttribute\(/g,'U($($1),')
    .replace(/const left=45,right=429,top=22,mid=79,bottom=136,band=182,rowHeight=13;[\s\S]*?<\/svg>`;/,'const x=p=>45+12*p,y=v=>79-57*v,columns=Array.from({length:33},(_,p)=>Array.from({length:width/2},(_,i)=>sinusoidalPositionPair(width,i,p))),curve=k=>columns.map((v,p)=>x(p)+\',\'+y(v[pair][k]).toFixed(2)).join(\' \'),cells=columns.map((v,p)=>v.flatMap(({sine,cosine})=>[sine,cosine]).map((a,d)=>\'<rect x="\'+(x(p)-6)+\'" y="\'+(182+d*13)+\'" width="12" height="13" class="pe-cell \'+(a<0?\'pe-negative\':\'pe-positive\')+\'" fill-opacity="\'+Math.abs(a).toFixed(4)+\'"/>\').join(\'\')).join(\'\'),mB=182+width*13,current=columns[position][pair],marker=x(position),aria=en?`Width ${width}, pair ${pair} sinusoidal curves and encoding matrix across positions 0..32 (highlighting p=${position}).`:`宽度 ${width}，第 ${pair} 对特征在位置 0 到 32 的曲线与编码矩阵。标出位置 ${position}。`;return`<svg class="pe-plot" viewBox="0 0 452 ${mB+29}" role="img" aria-label="${aria}">\n  <rect x="45" y="22" width="384" height="114" class="pe-plot-surface"/>\n  <path d="M45 22H429M45 79H429M45 136H429" class="pe-grid"/>\n  ${[[27,1],[84,0],[141,"−1"]].map(([Y,t])=>`<text x="34" y="${Y}" text-anchor="end">${t}</text>`).join("")}\n  ${["sine","cosine"].map(k=>`<polyline points="${curve(k)}" class="pe-${k}-line"/>`).join("")}\n  <text x="39" y="166">${en?"Encoding Matrix":"编码矩阵"}</text><text x="435" y="166" text-anchor="end">${en?"1 column per position":"一列对应一个位置"}</text>\n  <rect x="39" y="182" width="396" height="${width*13}" class="pe-matrix-surface"/>\n  ${cells}\n  <rect x="39" y="${182+pair*26}" width="396" height="26" class="pe-pair-outline"/>\n  ${[0,1].map(d=>`<text x="32" y="${193+pair*26+d*13}" text-anchor="end">${2*pair+d}</text>`).join("\\n  ")}\n  <path d="M${marker} 22V136M${marker} 176V${mB+3}" class="pe-position-line"/>\n  ${["sine","cosine"].map(k=>`<circle cx="${marker}" cy="${y(current[k])}" r="4.6" class="pe-${k}-point"/>`).join("")}\n  ${[0,8,16,24,32].map(p=>`<text x="${x(p)}" y="${mB+21}" text-anchor="middle">${p}</text>`).join("")}\n </svg>`;')
    .replace(/output\.textContent=enNow\s*\?`Output vector at Pos \$\{position\}: \[\$\{result\.output\.map\(value=>value\.toFixed\(3\)\)\.join\(', '\)\.replaceAll\('-','−'\)\}\]`\s*:`位置 \$\{position\} 的输出向量 \[\$\{result\.output\.map\(value=>value\.toFixed\(3\)\)\.join\(', '\)\.replaceAll\('-','−'\)\}\]`;/,"output.textContent=(enNow?'Output vector at Pos '+position+': ':'位置 '+position+' 的输出向量 ')+'['+result.output.map(v=>v.toFixed(3)).join(', ').replaceAll('-','−')+']';")
    .replace(/`<div class="calc-output"><div><strong>\$\{r\.success\.toFixed\(2\)\}%<\/strong>[\s\S]*?预算消耗率'\}<\/small><\/div><\/div>`/,'_cO([[r.success.toFixed(2)+"%",isEnNow?"Global Good-Event Ratio":"全局好事件比例"],[r.remaining.toFixed(2),isEnNow?"Remaining Bad-Event Budget":"剩余坏事件预算"],[r.burn.toFixed(2)+"×",isEnNow?"Error-Budget Burn Rate":"预算消耗率"]])')
    .replace(/`<div class="calc-output"><div><strong>\$\{\(r\.perToken\/1024\)\.toFixed\(1\)\}<\/strong>[\s\S]*?总逻辑KV'\}<\/small><\/div><\/div>`/,'_cO([[(r.perToken/1024).toFixed(1),"KiB / token"],[r.perRequestGiB.toFixed(3),isEnNow?"GiB / Request":"GiB / 请求"],[r.totalGiB.toFixed(3),isEnNow?"GiB / Total Logical KV":"GiB / 总逻辑KV"]])')
    .replace(/`<div class="calc-output"><div><strong>\$\{\(b\/a\)\.toFixed\(2\)\}×<\/strong>[\s\S]*?扩展效率'\}<\/small><\/div><\/div>`/,'_cO([[(b/a).toFixed(2)+"×",enNow?"Throughput Speedup":"吞吐加速比"],[(b/a/n*100).toFixed(1)+"%",enNow?"Scaling Efficiency":"扩展效率"]])')
    .replace(/\{preventScroll:(?:!0|true)\}/g,'_pS')
    .replace(/\{behavior:['"]instant['"]\}/g,'_bI')
    .replace('(side.querySelectorAll?.(\'details\')||[])','(W(side,"details")||[])')
    .replace('($(\'.sidebar\')?.querySelectorAll?.(\'details\')||[])','(W($(".sidebar"),"details")||[])')
    .replace(/slo\.innerHTML=en\?`<div class="interactive"><div class="demo-title">Error-Budget &amp; Burn-Rate Calculator <span>Single evaluation window · Sample traffic<\/span><\/div><div class="calc-fields">[\s\S]*?<div class="calc-result" aria-live="polite"><\/div><\/div>`;/,'slo.innerHTML=`<div class="interactive"><div class="demo-title">${en?"Error-Budget &amp; Burn-Rate Calculator <span>Single evaluation window · Sample traffic":"错误预算计算器 <span>同一统计窗口 · 示例数据"}</span></div>${_cF([["total",en?"Total Valid Events":"总事件数",0,1,prevTot],["good",en?"Good Events":"好事件数",0,1,prevGood],["target",en?"SLO Target (%)" :"SLO目标（%）",\'0.001" max="99.999\',.01,prevTgt]],"slo-")}<div class="calc-result" aria-live="polite"></div></div>`;')
    .replace(/<div class="calc-fields"><label>\$\{en\?'1-GPU Throughput \(samples\/s\)':'单卡吞吐（样本\/秒）'\}<input id="base-throughput"[\s\S]*?value="\$\{escapeHTML\(prevN\)\}"><\/label><\/div>/,'${_cF([["base-throughput",en?"1-GPU Throughput (samples/s)":"单卡吞吐（样本/秒）",.01,"any",prevA],["multi-throughput",en?"Multi-GPU Throughput (samples/s)":"多卡吞吐（样本/秒）",.01,"any",prevB],["gpu-count",en?"GPU Count":"GPU 数量",\'1" max="100000\',1,prevN]])}')
    .replace("'<div class=\"calc-fields\">'+fields.map(([id,label,value])=>`<label>${label}<input id=\"kv-${id}\" type=\"number\" min=\"1\" max=\"1000000\" step=\"1\" value=\"${escapeHTML(value)}\"></label>`).join('')+'</div>'","_cF(fields.map(([k,l,v])=>[k,l,'1\" max=\"1000000',1,v]),'kv-')")
    .replace(/Object\.keys\(learningProfiles\)\.find\(\s*(?:key|id)\s*=>\s*learningProfiles\[(?:key|id)\]\s*===\s*([A-Za-z_$][A-Za-z0-9_$]*)\)/g,'_pK($1)')
    .replace("(en?('Pair '+i+' · '+2*i+' / '+(2*i+1)):('第 '+i+' 对 · '+2*i+' / '+(2*i+1)))","((en?'Pair '+i:'第 '+i+' 对')+' · '+2*i+' / '+(2*i+1))")
    .replace(/if\(lbls\[0\]\?\.firstChild\?\.nodeType===3\)[\s\S]*?if\(lbls\[2\]\?\.firstChild\?\.nodeType===3\)lbls\[2\]\.firstChild\.nodeValue=en\?'Position p':'位置 p';/,"(en?'Feature Width D|Channel Pair i|Position p':'特征宽度 D|特征对 i|位置 p').split('|').forEach((v,i)=>{if(lbls[i]?.firstChild?.nodeType===3)lbls[i].firstChild.nodeValue=v;});")
    .replace(/if\(ck\[0\]\)ck\[0\]\.textContent=[\s\S]*?if\(mk\[2\]\)mk\[2\]\.textContent=en\?'Positive':'正值';/,"(en?'sin · even dim|cos · odd dim|X-axis: position p':'sin · 偶数维|cos · 奇数维|横轴为位置 p').split('|').forEach((v,i)=>{if(ck[i])ck[i].textContent=v;});const mk=demo.querySelectorAll('p.pe-matrix-key span');(en?'Negative|Near 0|Positive':'负值|浅色接近 0|正值').split('|').forEach((v,i)=>{if(mk[i])mk[i].textContent=v;});")
    .replace(/([A-Za-z0-9_$])?\[\.\.\.new Set\(((?:[^()]+|\((?:[^()]+|\([^()]*\))*\))+)\)\]/g,(_,p,x)=>(p?p+' ':'')+'_U('+x+')')
    .replace("const suggestions=['article:cloud-overview','knowledge:mf-tensors','knowledge:tr-ddp','knowledge:sv-kv','knowledge:ag-runtime','knowledge:ag-recovery'];return suggestions.map(id=>index.find(e=>e.id===id))",'return searchSuggestions.map(s=>index.find(e=>e.id===s.id))')
    .replace(/if\(en\)return ?`<span><b>p = \$\{position\}<\/b> · dims[\s\S]*?连续周期约 \$\{\(2\*Math\.PI\/frequency\)\.toFixed\(3\)\} 个位置单位<\/span>`;/,'const _fP=+(frequency.toPrecision(5)),_aP=+(angle.toPrecision(5)),_wL=(2*Math.PI/frequency).toFixed(3);return`<span><b>p = ${position}</b> · ${en?"dims "+2*pair+" &amp;":"维度 "+2*pair+" 和"} ${2*pair+1}</span>\n  <span>${en?_fP+" rad/pos · phase "+_aP+" rad":"每格转 "+_fP+" 弧度 · 相位 "+_aP+" 弧度"}</span>\n  <span>[sin, cos] = <b>[${sine.toFixed(4)}, ${cosine.toFixed(4)}]</b></span>\n  <span>${en?"Wavelength ≈ "+_wL+" positions":"连续周期约 "+_wL+" 个位置单位"}</span>`;')
    .replace(/progress\[([A-Za-z_$][\w$.[\]]*)\]\?\((_enRd|_enR)\?'✓ Completed · Click to undo':'✓ 已读 · 点击取消'\):\((_enRd|_enR)\?'Mark as Completed':'标记为已读'\)/g,'_rdL($2,progress[$1])')
    .replace("const en=document.documentElement?.dataset?.infraLang==='en'||(typeof location==='object'&&new URLSearchParams(location.search||'').get('lang')==='en');",'const en=_iE();')
    .replace(/const body=en\?\[['"]InfraAtlas Study Note['"][\s\S]*?不代表网站已自动收到反馈。'\]\.join\('\\n'\);/,"const _nE=en?'Not entered':'未填写',body=[en?'InfraAtlas Study Note':'InfraGuide 阅读记录',a.number+' '+(en?enTitle||a.id:a.title),publicSiteOrigin+'/article/'+a.id+'/'+(en?'?lang=en':''),'',en?'Exercise Answer / Lab Observation:':'练习答案 / 实验结果：',answer||_nE,'',en?'Open Question / Example Requested:':'卡点 / 希望补充的例子：',question||_nE,'',en?'This local study record was authored explicitly by the reader in their browser.':'这是一份读者主动填写的记录，不代表网站已自动收到反馈。'].join('\\n');")
    .replace(/const baseFields=en\?\[\['layers'[\s\S]*?\['requests','并发请求',16\]\];/,"const _kK='layers|heads|dimension|bytes|tokens|requests'.split('|'),baseFields=(en?'Layers|KV Heads|Head Dim|Bytes / Elem|Tokens / Req|Concurrent Reqs':'层数|KV头数|头维度|元素字节数|每请求保留token|并发请求').split('|').map((l,i)=>[_kK[i],l,[32,8,128,2,4096,16][i]]);")
    .replace(/(?:_G|globalThis)\.infraEnglishEditions\b(?!\s*=)/g,'_G["infraEnglishEditions"]')
    .replace(/(?:_G|globalThis)\.__infra([A-Za-z0-9_]+)/g,'_G[_I0+"$1"]')
    .replace(/(?<!\()\b_G\[_I0\+("[^"]+")\](?!\s*=(?!=)|\s*\|\|=)/g,'_I1($1)')
    .replace(/([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\.match\(\/(\^?)\\\/(article|module|track)\\\/\(\[a-z0-9-\]\+\)\\\/\?\$\/\)\?\.\[1\]/g,(_,e,hat,k)=>hat===''&&k==='article'?'_mA('+e+')':'_mA('+e+',"'+hat+k+'")')
    .replace(/if\(!_5\((?:document|_D)\.createElement\)\)return;/g,'if(_nD())return;')
    .replace(/\blearningProfileRoute\(([A-Za-z_$][A-Za-z0-9_$]*)\)/g,'$1.route')
    .replace(/\btypeof\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*===?\s*['"]undefined['"]/g,'typeof $1>"u"')
    .replace(/\btypeof\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*!==?\s*['"]undefined['"]/g,'typeof $1<"u"')
    .replace(/\btypeof\s+getInfraLang\s*===?\s*['"]function['"]\s*&&\s*(?<!_iE=\(\)=>)(?:getInfraLang\(\)|_o\(\))\s*===\s*['"]en['"]/g,'_iE()')
    .replace(/(?<!_iE=\(\)=>)\bgetInfraLang\(\)\s*===\s*['"]en['"]/g,'_iE()')
    .replace(",_iI=Number.isInteger","")
    .replace(/(?<![.\w$])Number\.isInteger\(/g,'_iI(')
    .replace(/\bNumber\(((?:[^();]+|\([^()]*\))+)\)/g,'+($1)')
    .replace(/\btypeof\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*!==?\s*['"]string['"]/g,'!_1($1)')
    .replace(/\btypeof\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*!==?\s*['"]function['"]/g,'!_5($1)')
    .replace(/\btypeof\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*!==?\s*['"]object['"]/g,'!(typeof $1==="object")')
    .replace(/\btypeof\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*===?\s*['"]string['"]/g,'_1($1)')
    .replace(/\btypeof\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*===?\s*['"]function['"]/g,'_5($1)')
    .replace(/!!([A-Za-z_$][A-Za-z0-9_$]*)\s*&&\s*typeof\s+\1\s*===?\s*['"]object['"]/g,'_6($1)')
    .replace(/\btypeof\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*===?\s*['"]object['"]\s*&&\s*\1\b/g,'_6($1)');
   const scan=(seg,onLit,onCode=x=>x)=>{
    let out='',cb='',i=0;
    const fl=()=>{if(cb){out+=onCode(cb);cb='';}};
    while(i<seg.length){
     const ch=seg[i];
     if(ch==='/'&&seg[i+1]==='/'){fl();const nl=seg.indexOf('\n',i+2),e=nl<0?seg.length:nl+1;out+=seg.slice(i,e);i=e;continue;}
     if(ch==='/'&&seg[i+1]==='*'){fl();const ec=seg.indexOf('*/',i+2),e=ec<0?seg.length:ec+2;out+=seg.slice(i,e);i=e;continue;}
     if(ch==='/'){const pv=(out+cb).trimEnd(),pc=pv[pv.length-1]||'';if('(=:[!&|?{;,~^+-*%<>'.includes(pc)||/(?:return|typeof|case|throw|delete|void|in|of)\s*$/.test(out+cb)){fl();let j=i+1,ic=false;for(;j<seg.length;j++){if(seg[j]==='\\'){j++;continue;}if(seg[j]==='[')ic=true;else if(seg[j]===']')ic=false;else if(seg[j]==='/'&&!ic){j++;while(/[gimsuy]/.test(seg[j]||''))j++;break;}else if(seg[j]==='\n')break;}out+=seg.slice(i,j);i=j;continue;}}
     if(ch==='`'){
      fl();
      const parseT=(s,st)=>{let p=st+1,cs=p;const pts=[];while(p<s.length){if(s[p]==='\\'){p+=2;continue;}if(s[p]==='`'){pts.push({t:0,r:s.slice(cs,p)});return{e:p+1,pts};}if(s[p]==='$'&&s[p+1]==='{'){pts.push({t:0,r:s.slice(cs,p)});p+=2;const es=p;let d=1;while(p<s.length&&d>0){const tc=s[p];if(tc==='\\'){p+=2;continue;}if(tc==="'"||tc==='"'){const q=tc;p++;while(p<s.length){if(s[p]==='\\')p+=2;else if(s[p]===q){p++;break;}else p++;}continue;}if(tc==='`'){p=parseT(s,p).e;continue;}if(tc==='/'&&s[p+1]==='/'){while(p<s.length&&s[p]!=='\n')p++;continue;}if(tc==='/'&&s[p+1]==='*'){p+=2;while(p<s.length&&!(s[p]==='*'&&s[p+1]==='/'))p++;p+=2;continue;}if(tc==='{')d++;else if(tc==='}'){d--;if(d===0){pts.push({t:1,r:s.slice(es,p)});p++;cs=p;break;}}p++;}continue;}p++;}return{e:p,pts:[{t:0,r:s.slice(st+1,p)}]};};
      const bf=out.slice(-16),isTag=/[A-Za-z0-9_$)\]]$/.test(bf)&&!/(?:return|throw|case|delete|void|typeof|yield|await|in|of|else|do)$/.test(bf),pr=parseT(seg,i);
      if(isTag){out+=seg.slice(i,pr.e);i=pr.e;continue;}
      if(pr.pts.length===1&&pr.pts[0].t===0){out+=onLit('`'+pr.pts[0].r+'`',bf,'');i=pr.e;continue;}
      let tb='`',tEnc=false;
      for(const pt of pr.pts){
       if(pt.t===1)tb+='${'+scan(pt.r,onLit,onCode)+'}';
       else{
        const res=onLit('`'+pt.r+'`','','TPL_RAW');
        if(res!=='`'+pt.r+'`'){tb+=res;tEnc=true;}else tb+=pt.r;
       }
      }
      out+=(tEnc?((/[A-Za-z0-9_$]$/.test(bf)?' ':'')+'Z('+tb+'`)'):(tb+'`'));i=pr.e;continue;
     }
     if(ch==="'"||ch==='"'){fl();let j=i+1;for(;j<seg.length;j++){if(seg[j]==='\\'){j++;continue;}if(seg[j]===ch){j++;break;}}const tok=seg.slice(i,j),af=seg.slice(j,j+12),bf=out.slice(-16);out+=onLit(tok,bf,af);i=j;continue;}
     cb+=ch;i++;
    }
    fl();return out;
   };
   const lits=[];
   const isValLit=(bf,af)=>!/Z[12]?\(\s*$/.test(bf)&&!(/^\s*:/.test(af)&&!/\?\s*$/.test(bf));
   const toZTpl=s=>{let t='`';for(let i=0;i<s.length;i++){const c=s[i];if(c==='\\')t+='\\\\';else if(c==='`')t+='\\`';else if(c==='$'&&s[i+1]==='{')t+='\\$';else if(c==='\r')t+='\\r';else if(c==='\0')t+='\\x00';else if(c==='\u2028')t+='\\u2028';else if(c==='\u2029')t+='\\u2029';else t+=c;}return t+'`';};
   const _tB2=s=>{let b=Buffer.byteLength(s);for(let i=0;i<s.length;i++){const c=s[i];if(c==='\\'||c==='`'||(c==='$'&&s[i+1]==='{')||c==='\r')b++;else if(c==='\0'||c==='\u2028'||c==='\u2029')b+=3;}return b;};
   scan(codeSeg,(tok,bf,af)=>{if(af==='TPL_RAW'){const r=tok.slice(1,-1);if(r.length>=3&&!/[\x02-\x08\x0b\x0c\x0e-\x1f\x7f\u0100-\u07ff]/.test(r))lits.push(r);return tok;}if(isValLit(bf,af)&&Buffer.byteLength(tok)>=4){try{const v=vm.runInNewContext('('+tok+')');if(typeof v==='string'&&!/[\x02-\x08\x0b\x0c\x0e-\x1f\x7f\u0100-\u07ff]/.test(v))lits.push(v);}catch{}}return tok;});
   let work=lits.join('\r');
   for(let idx=0;idx<dict.length;idx++)work=work.split(dict[idx]).join(_dCh(idx));
   const counts=new Map();
   for(let i=0;i<work.length;i++){for(let L=1;L<=28&&i+L<=work.length;L++){const g=work.slice(i,i+L);if(/["\\`\r\x00\x01\x7f\u0100-\u07ff]/.test(g))break;if(_tB2(g)>=3)counts.set(g,(counts.get(g)||0)+1);}}
   const _sepC=s=>s.length>=1&&s.length<=9&&!/[\ud800-\udfff]/.test(s)?0:1;
   const artDictLen=dict.length;
   const allCodeCand=[...counts.entries()].filter(([,c])=>c>=2).map(([ph,c])=>{const b=_tB2(ph);return{ph,b,score:c*(b-2)-(b+_sepC(ph))};}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
   let pool=[...allCodeCand.filter(x=>x.ph.length>4).slice(0,3800),...allCodeCand.filter(x=>x.ph.length<=4)].sort((a,b)=>b.score-a.score);
   while(dict.length<1792&&pool.length){
    let bI=-1,bG=0;const cN=Math.min(pool.length,240);
    for(let k=0;k<cN;k++){const it=pool[k];let h=0,p=0;while((p=work.indexOf(it.ph,p))!==-1){h++;p+=it.ph.length;}const g=h*(it.b-2)-(it.b+_sepC(it.ph));it.score=g;if(g>bG){bG=g;bI=k;}}
    if(bI<0){if(pool.length<=cN)break;pool.splice(0,cN);continue;}const ph=pool[bI].ph;pool.splice(bI,1);work=work.split(ph).join(_dCh(dict.length));dict.push(ph);if(dict.length%6===0)pool=pool.filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
   }
   const newCode=scan(codeSeg,(tok,bf,af)=>{
    if(af==='TPL_RAW'){
     const raw=tok.slice(1,-1);
     if(!raw||/[\x02-\x08\x0b\x0c\x0e-\x1f\x7f\u0100-\u07ff]/.test(raw))return tok;
     let enc=raw;
     for(let idx=0;idx<dict.length;idx++){const ph=dict[idx];if(!ph.includes('\\')&&!ph.includes('`')&&!ph.includes('${'))enc=enc.split(ph).join(_dCh(idx));}
     return Buffer.byteLength(raw)-Buffer.byteLength(enc)>=1?enc:tok;
    }
    if(isValLit(bf,af)&&Buffer.byteLength(tok)>=4){
     try{
      const v=vm.runInNewContext('('+tok+')');
      if(typeof v==='string'&&!/[\x02-\x08\x0b\x0c\x0e-\x1f\x7f\u0100-\u07ff]/.test(v)){
       let enc=v;for(let idx=0;idx<dict.length;idx++)enc=enc.split(dict[idx]).join(_dCh(idx));
       const sp=/[A-Za-z0-9_$]$/.test(bf)?' ':'';
       const ex=sp+'Z('+JSON.stringify(enc)+')',exT=sp+'Z'+toZTpl(enc);
       if((af!=='TPL_CHUNK'&&v.length>=4)||Buffer.byteLength(tok)-Math.min(Buffer.byteLength(ex),Buffer.byteLength(exT))>=(af==='TPL_CHUNK'?2:1))return ex;
      }
     }catch{}
    }
    return tok;
   },c=>c
    .replace(/\btypeof\s+getInfraLang\s*===?\s*['"]function['"]\s*&&\s*/g,'')
    .replace(/\btypeof\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*===?\s*['"]string['"]/g,'_1($1)')
    .replace(/\btypeof\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*===?\s*['"]function['"]/g,'_5($1)')
    .replace(/(?<![.\w$])Number\.isFinite\(/g,'_2(')
    .replace(/(?<![.\w$])Number\.isSafeInteger\(/g,'_iS(')
    .replace(/(?<![.\w$])requestAnimationFrame\(/g,'_rA(')
    .replace(/(?<!function\s+)(?<![.\w$:])escapeHTML\(/g,'E(')
    .replace(/(?<!function\s+)(?<![.\w$:])trainingEscape\(/g,'_d(')
    .replace(/(?<!function\s+)(?<![.\w$:])articleById\(/g,'B(')
    .replace(/(?<![.\w$])articles\.find\(\s*([A-Za-z_$][\w$]*)\s*=>\s*\1\.id\s*===\s*([^()]+)\)/g,'B($2)')
    .replace(/(?<!function\s+)(?<![.\w$:])sinusoidalPositionPair\(/g,'_sP(')
    .replace(/(?<!function\s+)(?<![.\w$:])sidebarView\(/g,'_sV(')
    .replace(/(?<!_a=)(?<!\{\s*|,\s*|const\s+|let\s+)(?<![.\w$:])articles\b(?!\s*[:=])/g,'_a')
    .replace(/(?<!_u0=)(?<!\{\s*|,\s*|const\s+|let\s+)(?<![.\w$:])modules\b(?!\s*[:=])/g,'_u0')
    .replace(/([A-Za-z0-9_$)\]]+)\.split\(['"]\|['"]\)/g,'_S0($1)')
    .replace(/([A-Za-z0-9_$)\]]+)\.split\(([^(),]+)\)/g,'_S0($1,$2)')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\.forEach\(/g,'_E($1,')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\.includes\(/g,'_N0($1,')
    .replace(/(?<!function\s+)(?<![.\w$:])moduleFor\(/g,'_M(')
    .replace(/(?<!function\s+)(?<![.\w$:])hostedPath\(/g,'_e(')
    .replace(/(?<!function\s+)(?<![.\w$:])readerInternalHref\(/g,'_f(')
    .replace(/(?<!function\s+)(?<![.\w$:])normalizeSearchText\(/g,'_g(')
    .replace(/(?<!function\s+)(?<![.\w$:])learningGoalEvidenceID\(/g,'_i(')
    .replace(/(?<!function\s+)(?<![.\w$:])learningProfileGateChapters\(/g,'_k(')
    .replace(/(?<!function\s+)(?<![.\w$:])learningContextHref\(/g,'_m(')
    .replace(/(?<!function\s+)(?<![.\w$:])chapterReadingContext\(/g,'_K(')
    .replace(/(?<!function\s+)(?<![.\w$:])readingArticleURL\(/g,'_V(')
    .replace(/(?<!function\s+)(?<![.\w$:])searchContains\(/g,'_X(')
    .replace(/(?<!function\s+)(?<![.\w$:])syncSixLayerContinuationLabel\(/g,'_H(')
    .replace(/(?<!function\s+)(?<![.\w$:])initChapterInterviewPitchCard\(/g,'_I(')
    .replace(/(?<!function\s+)(?<![.\w$:])ensureHeaderLangSwitch\(\)/g,'_N()')
    .replace(/(?<!function\s+)(?<![.\w$:])syncSixPillarHeaderActive\(\)/g,'_Q()')
    .replace(/(?<!_p=)(?<!\{\s*|,\s*)(?<![.\w$:])learningProfiles\b(?!\s*[:=])/g,'_p')
    .replace(/(?<!_q=)(?<!\{\s*|,\s*)(?<![.\w$:])trackDefinitions\b(?!\s*[:=])/g,'_q')
    .replace(/(?<!function\s+)(?<![.\w$:])getInfraLang\(\)/g,'_o()')
    .replace(/(?<!_iE=\(\)=>)(?:_o\(\)|getInfraLang\(\))\s*===\s*['"]en['"]/g,'_iE()')
    .replace(/(?<![.\w$])Object\.entries\(/g,'_t(')
    .replace(/(?<![.\w$])Object\.fromEntries\(/g,'_v(')
    .replace(/(?<![.\w$])Object\.keys\(/g,'_x(')
    .replace(/(?<![.\w$])Object\.assign\(/g,'_z(')
    .replace(/(?<![.\w$])Object\.hasOwn\(/g,'_A(')
    .replace(/(?<![.\w$])Array\.isArray\(/g,'_w(')
    .replace(/(?<!function\s+)(?<![.\w$:])selectedLearningProfile\(\)/g,'_P()')
    .replace(/(?<![.\w$])document\.documentElement\b/g,'_0')
    .replace(/\bnew\s+URLSearchParams\(/g,'_3(')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\.classList\.toggle\(/g,'_4($1,')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*)\.preventDefault\(\)/g,'_8($1)')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*)\.target\??\.closest\(/g,'_T($1,')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\??\.closest\(/g,'_C($1,')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*)\.startsWith\(/g,'_Z($1,')
    .replace(/(?<![.\w$])JSON\.parse\(/g,'_9(')
    .replace(/(?<![.\w$:])decodeURIComponent\(/g,'_b(')
    .replace(/\bnew\s+URL\(/g,'_c(')
    .replace(/\bBoolean\(((?:[^()]+|\([^()]*\))+)\)/g,'!!($1)')
    .replace(/\bNumber\(((?:[^()]+|\([^()]*\))+)\)/g,'+($1)')
    .replace(/\bString\(([A-Za-z_$][A-Za-z0-9_$]*)\)/g,'(""+$1)')
    .replace(/\bString\(([^(),;]+)\)/g,'(""+($1))')
    .replace(/(?<![.\w$:])const\s+/g,'let ')
    .replace(/(?<![.\w$:])const(?=\s*[\[{])/g,'let')
    .replace(/===\s*true\b/g,'===!0')
    .replace(/===\s*false\b/g,'===!1')
    .replace(/\breturn\s+false\b/g,'return!1')
    .replace(/\breturn\s+true\b/g,'return!0')
    .replace(/(?<![.\w$:])(true|false)\b(?!\s*:)/g,(_,w)=>w==='true'?'!0':'!1')
    .replace(/===\s*undefined\b/g,'===void 0')
    .replace(/!==\s*undefined\b/g,'!==void 0')
    .replace(/(?<![.\w$])document\.querySelector\(/g,'$(')
    .replace(/(?<![.\w$])document\.getElementById\(/g,'J(')
    .replace(/(?<![.\w$])document\.createElement\(/g,'C(')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\.textContent=(?!=)((?:[^;{}(),]|\([^()]*\))+)(?=[;}])/g,'_tC($1,$2)')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\.innerHTML=(?!=)((?:[^;{}(),]|\([^()]*\))+)(?=[;}])/g,'_iH($1,$2)')
    .replace(/(?<![.\w$])(?!document\b)([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\??\.querySelector(?:\?\.)?\(/g,'Q($1,')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\??\.querySelectorAll(?:\?\.)?\(/g,'W($1,')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\??\.setAttribute(?:\?\.)?\(/g,'U($1,')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\??\.getAttribute(?:\?\.)?\(/g,'F($1,')
    .replace(/(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*(?:\([^()]*\))?)\??\.addEventListener\(/g,'Y($1,')
    .replace(/=>\{\s*return\s+((?![{\s])[^;{}]+?);?\s*\}/g,'=>$1')
    .replace(/(?<![.\w$:])document\b(?!\s*[:}])/g,'_D')
    .replace(/(?<![.\w$:])location\b(?!\s*[:}])/g,'_L')
    .replace(/(?<![.\w$:])globalThis\b(?!\s*[:}])/g,'_G')
    .replace(/(?<![.\w$:])localStorage\b(?!\s*[:}])/g,'_S')
    .replace(/(?<![.\w$:])window\b(?!\s*[:}])/g,'_W')
   );
   const _topIds=['_a','_u0','_sP','_sV','_rS','_sr','_S0','_E','_N0','Z2','_bA','_hI','_cH','_cF','_cO','_sp','_gS','_cX','_bP','_oD','_fC','_aV','_rO','_sC','_aP','_rC','_pS','_bI','_iS','_rA','sloValidation','kvValidation','trackForModule','siteSearchCache','buildSiteSearchIndex','_tC','_iH','_rdL','_nD','_mA','_I1','_I0','_pK','_cI','_aI','_aL','_mI','_nS','_cd','_sD','_sI','_sSt','_sRs','_lSA','_err','_iI','_CA','_D1','documentPathname','startSearch','_cleanP','_remOp','_pm','_ldS','_hBG','_bGM','_sPr','_bGT','_cwA','_ccA','_euA','_eh','_lG','_lS','initSinusoidalPositionDemo','sinusoidalPositionReading','sinusoidalPositionOptions','initInteractive','initReaderActions','courseDirectoryEntries','trackRoadmapLink','normalizeInternalLinks','initSixPillarHeaderNav','initBackToTopButton','initSearchGlossaryHook','markInfraHydrated','initReadingComfort','initFieldConceptMaps','focusLocalSearchResult','clearSearchSelection','sharedBackToTopBtn','ensureChapterPackLoaded','ensureChapterCalculatorsLoaded','getChapterCalculatorsApi','getEnUiApi','renderSearch','openSearch','applyTheme','getCollectionWorkbenchApi','infraChapterPackManifest','_baseShardEnv','siteSearchExcerpt','publicSiteOrigin','learningGoalEvidenceKeys','_checkBootGlossaryUrl','searchFind','restoreSearchEntry','initCollectionWorkbench','routingBucket','routingGrams','staticReadingVersion','infraBasePath','searchSuggestions','searchCatalog','searchKnowledgeCount','searchGeneration','collectionAbort','ordered','infraEnglishEditions','beginnerGlossaryCategories','beginnerGlossary','applyInfraLanguage','ensureCollectionWorkbenchLoaded','openStudyNotebookDialog','normalizeSearchText','initChapterInterviewPitchCard','syncSixLayerContinuationLabel','openInfraToolkitDialog','ensureEnglishEditionsLoaded','infraPillarMetaEn','learningGoalEvidenceReturn','openReaderShortcutsDialog','initBilingualEngine','ensureGlossaryDataLoaded','canonicalChapterFromPath','selectedLearningProfile','plainChapterGuides','plainModuleGuides','fullSectionRewrites','chapterQuizzes','plainDiagramGuides','conceptGenealogyCards','interviewBankData','openGlossaryDialog','closeGlossaryPopover','infraSixPillars','chapterToPillarMap','moduleToPillarMap','ensureHeaderLangSwitch','syncSixPillarHeaderActive','chapterDirectoryTitle','initSystemInteractive','chapterReadingMinutes','chapterAnimatedScenes','chapterLecturePrimers','microSimDefinitions','chapterMicroSimMap','chapterDeepWalkthroughs','deepMicroSimDefinitions','initTrackEntryCockpit','resolveActivePillarId','ensureEnglishUiLoaded','learningProfileGateChapters','exportStudyMarkdown','initCodeBlockPolish','ensureInterviewBankLoaded','initAttentionDemo','initScalingDemo','writeStore','readStore','learningProfilePriority','learningConceptChapters','learningGoalEvidenceID','formatLectureInline','initChapterCompass','getChapterEnBrief','setInfraLang','getInfraLang','searchPlainText','searchContains','checks','toastTimer','currentPath','escapeHTML','trainingEscape','hostedPath','articleById','moduleFor','articleURL','sidebar','toast','buildEnglishScenarioQuiz','buildEnglishMicroSim','syncSidebarEnglish','liveCalcEnSpecs','rememberZhText','rememberZhHTML'];
   const _manualTop=new Map([['_sD','_g0'],['_sI','_g1'],['listen','_j'],['restoreDocumentFragment','_R'],['followCourseRedirect','_F'],['hydrateStaticArticle','_Y'],['publicRoute','_u'],['escapeHTML','E'],['trainingEscape','_d'],['hostedPath','_e'],['normalizeSearchText','_g'],['learningGoalEvidenceID','_i'],['learningProfileGateChapters','_k'],['getInfraLang','_o'],['searchContains','_X'],['syncSixLayerContinuationLabel','_H'],['initChapterInterviewPitchCard','_I'],['ensureHeaderLangSwitch','_N'],['syncSixPillarHeaderActive','_Q'],['selectedLearningProfile','_P'],['articleById','B'],['moduleFor','_M']]);
   const renameTopTokens=fullSrc=>{
    const toks=[];let i=0,n=fullSrc.length;
    const isIdS=c=>/[A-Za-z_$]/.test(c),isIdC=c=>/[A-Za-z0-9_$]/.test(c);
    const prevNW=()=>{for(let k=toks.length-1;k>=0;k--)if(toks[k].k!=='ws')return toks[k];return null;};
    const canRgx=()=>{const p=prevNW();if(!p)return true;if(p.k==='punc')return/^(?:[({\[,;:=?!&|+\-*~^%<>]+|=>|\?\.)$/.test(p.v);return p.k==='id'&&/^(return|throw|case|delete|void|typeof|yield|await|in|instanceof|of|else|do)$/.test(p.v);};
    function lexT(endB){
     let bD=0;
     while(i<n){
      const c=fullSrc[i];
      if(endB&&c==='}'&&bD===0)return;
      if(/\s/.test(c)){let s=i;while(i<n&&/\s/.test(fullSrc[i]))i++;toks.push({k:'ws',v:fullSrc.slice(s,i)});continue;}
      if(c==='/'&&fullSrc[i+1]==='/'){let s=i;while(i<n&&fullSrc[i]!=='\n')i++;toks.push({k:'ws',v:fullSrc.slice(s,i)});continue;}
      if(c==='/'&&fullSrc[i+1]==='*'){let s=i;i+=2;while(i<n&&!(fullSrc[i]==='*'&&fullSrc[i+1]==='/'))i++;i+=2;toks.push({k:'ws',v:fullSrc.slice(s,i)});continue;}
      if(c==="'"||c==='"'){let s=i;const q=c;i++;while(i<n){if(fullSrc[i]==='\\')i+=2;else if(fullSrc[i]===q){i++;break;}else i++;}toks.push({k:'str',v:fullSrc.slice(s,i)});continue;}
      if(c==='`'){let s=i;i++;while(i<n){if(fullSrc[i]==='\\'){i+=2;continue;}if(fullSrc[i]==='`'){i++;toks.push({k:'tpl',v:fullSrc.slice(s,i)});break;}if(fullSrc[i]==='$'&&fullSrc[i+1]==='{'){toks.push({k:'tpl',v:fullSrc.slice(s,i)});toks.push({k:'tpl_open',v:'${'});i+=2;lexT(true);toks.push({k:'tpl_close',v:'}'});i++;s=i;}else i++;}continue;}
      if(c==='/'&&canRgx()){let s=i;i++;let ic=false;while(i<n){if(fullSrc[i]==='\\')i+=2;else if(fullSrc[i]==='['){ic=true;i++;}else if(fullSrc[i]===']'){ic=false;i++;}else if(fullSrc[i]==='/'&&!ic){i++;while(i<n&&/[a-z]/i.test(fullSrc[i]))i++;break;}else if(fullSrc[i]==='\n')break;else i++;}toks.push({k:'rgx',v:fullSrc.slice(s,i)});continue;}
      if(isIdS(c)){let s=i;while(i<n&&isIdC(fullSrc[i]))i++;toks.push({k:'id',v:fullSrc.slice(s,i)});continue;}
      if(/[0-9]/.test(c)||(c==='.'&&/[0-9]/.test(fullSrc[i+1]||''))){let s=i;if(c==='.')i++;while(i<n&&/[0-9a-fA-FxXoObBeE._]/.test(fullSrc[i]))i++;toks.push({k:'num',v:fullSrc.slice(s,i)});continue;}
      if(fullSrc.slice(i,i+3)==='...'){toks.push({k:'punc',v:'...'});i+=3;continue;}
      if(c==='{')bD++;else if(c==='}')bD--;
      const two=fullSrc.slice(i,i+2);
      if(['=>','?.','++','--','==','!=','<=','>=','&&','||','??'].includes(two)){toks.push({k:'punc',v:two});i+=2;continue;}
      toks.push({k:'punc',v:c});i++;
     }
    }
    lexT(false);
    const allUsed=new Set([..._manualTop.values()]);
    for(const m of own('reader-startup.js').matchAll(/[A-Za-z_$][A-Za-z0-9_$]*/g))allUsed.add(m[0]);
    const topSet=new Set(_topIds),topFreq=new Map();
    for(const tk of toks){if(tk.k==='id'){allUsed.add(tk.v);if(topSet.has(tk.v)&&!_manualTop.has(tk.v))topFreq.set(tk.v,(topFreq.get(tk.v)||0)+1);}}
    const freePool=[],_c1='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_$',_c2='0123456789'+_c1;
    for(const p1 of _c1)if(!allUsed.has(p1)&&!_KW.has(p1))freePool.push(p1);
    for(const p1 of _c1)for(const p2 of _c2){const s2=p1+p2;if(!allUsed.has(s2)&&!_KW.has(s2))freePool.push(s2);}
    const topMap=new Map(_manualTop);
    const sortedTop=_topIds.filter(nm=>!_manualTop.has(nm)).sort((a,b)=>(topFreq.get(b)||0)-(topFreq.get(a)||0));
    sortedTop.forEach((nm,ix)=>topMap.set(nm,freePool[ix]));
    const pI=new Int32Array(toks.length).fill(-1),nI=new Int32Array(toks.length).fill(-1);
    let ls=-1;for(let k=0;k<toks.length;k++){pI[k]=ls;if(toks[k].k!=='ws')ls=k;}
    ls=-1;for(let k=toks.length-1;k>=0;k--){nI[k]=ls;if(toks[k].k!=='ws')ls=k;}
    const isObj=idx=>{const pv=toks[pI[idx]]?.v;return/^(?:return|of|in|[=(\[,:?]|&&|\|\||\?\?)$/.test(pv||'');};
    const isDestruct=idx=>{const pv=toks[pI[idx]]?.v;return/^(?:let|const|var)$/.test(pv||'');};
    const st=[],firstOcc=new Map();
    for(let j=0;j<toks.length;j++){
     const tk=toks[j];
     if(tk.k==='tpl_open'){st.push('${');continue;}
     if(tk.k==='tpl_close'){st.pop();continue;}
     if(tk.k==='punc'){if(tk.v==='{')st.push(isDestruct(j)?'dst{':isObj(j)?'obj{':'blk{');else if(tk.v==='('||tk.v==='[')st.push(tk.v);else if(tk.v==='}'||tk.v===')'||tk.v===']')st.pop();continue;}
     if(tk.k==='id'){
      if(!topMap.has(tk.v)){if(!firstOcc.has(tk.v))firstOcc.set(tk.v,j);continue;}
      const id=topMap.get(tk.v),pv=toks[pI[j]]?.v,nx=toks[nI[j]]?.v,top=st[st.length-1];
      if(pv==='.'||pv==='?.'||top==='dst{'){if(!firstOcc.has(tk.v))firstOcc.set(tk.v,j);continue;}
      if(!firstOcc.has(id))firstOcc.set(id,j);
      if(top==='obj{'&&(pv==='{'||pv===',')){
       if(nx===':'||nx==='(')continue;
       if(nx===','||nx==='}'){tk.v=tk.v+':'+id;continue;}
      }
      tk.v=id;
     }
    }
    const matchCl=(oI,op,cl)=>{let d=0;for(let j=oI;j<toks.length;j++){if((toks[j].k==='punc'&&toks[j].v===op)||(op==='{'&&toks[j].k==='tpl_open'))d++;else if((toks[j].k==='punc'&&toks[j].v===cl)||(cl==='}'&&toks[j].k==='tpl_close')){d--;if(d===0)return j;}}return -1;};
    let bDep=0;
    for(let j=0;j<toks.length;j++){
     const tk=toks[j];
     if(tk.k==='tpl_open'){bDep++;continue;}
     if(tk.k==='tpl_close'){bDep--;continue;}
     if(tk.k==='punc'){if(tk.v==='{')bDep++;else if(tk.v==='}'||tk.v==='};')bDep--;continue;}
     if(bDep===1&&tk.k==='id'&&tk.v==='function'){
      const pvIdx=pI[j],isAs=pvIdx>=0&&toks[pvIdx].k==='id'&&toks[pvIdx].v==='async',kwIdx=isAs?pvIdx:j;
      const pvB=pI[kwIdx]>=0?toks[pI[kwIdx]].v:'';
      if(pvB&&!pvB.endsWith(';')&&pvB!=='{'&&pvB!=='}')continue;
      const nmIdx=nI[j];if(nmIdx<0||toks[nmIdx].k!=='id')continue;
      const id=toks[nmIdx].v,declKw='var';
      const pO=nI[nmIdx];if(pO<0||toks[pO].v!=='(')continue;
      const pC=matchCl(pO,'(',')');if(pC<0)continue;
      const bO=nI[pC];if(bO<0||toks[bO].v!=='{')continue;
      const bC=matchCl(bO,'{','}');if(bC<0)continue;
      let bad=false;
      for(let m=pO;m<=bC;m++){
       const mv=toks[m].v;
       if(toks[m].k==='id'&&(mv==='this'||mv==='arguments'||mv==='super'||mv==='prototype'||(mv==='target'&&toks[pI[m]]?.v==='.'&&toks[pI[pI[m]]]?.v==='new')||(m<=pC&&mv===id))){bad=true;break;}
      }
      if(bad)continue;
      if(pvB==='}'&&toks[pI[kwIdx]+1]?.k==='ws')toks[pI[kwIdx]+1].v='';
      if(pvB==='}')toks[pI[kwIdx]].v='};';
      if(isAs){toks[kwIdx].v=declKw;for(let w=kwIdx+1;w<=j;w++)toks[w].v='';toks[nmIdx].v=' '+id+'=async';toks[pC].v=')=>';}
      else{
       toks[j].v=declKw;
       for(let w=j+1;w<nmIdx;w++)toks[w].v=' ';
       toks[nmIdx].v=(j+1===nmIdx?' ':'')+id+'=';
       if(nI[pO]===pI[pC]&&toks[nI[pO]]?.k==='id'){toks[pO].v='';toks[pC].v='=>';}
       else toks[pC].v=')=>';
      }
      if(toks[nI[bC]]?.v!==';'){toks[bC].v='};';if(toks[bC+1]?.k==='ws')toks[bC+1].v='';}
      const fT=nI[bO],eS=fT>=0&&toks[fT].k==='id'&&toks[fT].v==='return'?nI[fT]:-1;
      if(eS>0&&eS<bC&&toks[eS].v!==';'&&!toks.slice(fT,eS).some(t=>t.k==='ws'&&t.v.includes('\n'))&&!toks.slice(bO,bC+1).some(t=>t.k==='ws'&&t.v.startsWith('//'))){
       let d0=0,okR=!0,hasCm=!1;
       for(let m=eS;m<bC;m++){
        const mt=toks[m];
        if(mt.k==='tpl_open'||(mt.k==='punc'&&/^[({[]$/.test(mt.v)))d0++;
        else if(mt.k==='tpl_close'||(mt.k==='punc'&&/^[)}\]]$/.test(mt.v)))d0--;
        else if(d0===0&&mt.k==='punc'){if(mt.v===';'&&m!==pI[bC]){okR=!1;break;}if(mt.v===',')hasCm=!0;}
       }
       if(okR&&d0===0){
        const wrap=hasCm||toks[eS].v==='{';
        toks[bO].v=wrap?'(':'';
        for(let w=bO+1;w<eS;w++)toks[w].v='';
        if(toks[pI[bC]]?.k==='punc'&&toks[pI[bC]].v===';')for(let w=pI[bC];w<bC;w++)toks[w].v='';
        toks[bC].v=(wrap?')':'')+(toks[nI[bC]]?.v===';'?'':';');
        if(toks[nI[bC]]?.v!==';'&&toks[bC+1]?.k==='ws')toks[bC+1].v='';
       }
      }
     }
    }
    const midSrc=toks.map(t=>t.v).join('');
    toks.length=0;i=0;n=midSrc.length;fullSrc=midSrc;lexT(false);
    const pI2=new Int32Array(toks.length).fill(-1),nI2=new Int32Array(toks.length).fill(-1);
    ls=-1;for(let k=0;k<toks.length;k++){pI2[k]=ls;if(toks[k].k!=='ws')ls=k;}
    ls=-1;for(let k=toks.length-1;k>=0;k--){nI2[k]=ls;if(toks[k].k!=='ws')ls=k;}
    let bD2=0;
    for(let j=0;j<toks.length;j++){
     const tk=toks[j];
     if(tk.k==='tpl_open'){bD2++;continue;}if(tk.k==='tpl_close'){bD2--;continue;}
     if(tk.k==='punc'){if(tk.v==='{')bD2++;else if(tk.v==='}'||tk.v==='};')bD2--;continue;}
     if(bD2===1&&tk.k==='id'&&(tk.v==='let'||tk.v==='const')){
      const pv=pI2[j]>=0?toks[pI2[j]]?.v:'';
      if((!pv||pv===';'||pv==='};'||pv==='{'||pv==='}')&&toks[nI2[j]]?.k==='id')tk.v='var';
     }
    }
    const dStk=[{decl:null}];
    for(let j=0;j<toks.length;j++){
     const tk=toks[j],top=dStk[dStk.length-1];
     if(tk.k==='ws'){if(top&&tk.v.includes('\n')&&dStk.length!==2)top.decl=null;continue;}
     if(tk.k==='tpl_open'){dStk.push({kind:'${',decl:null});continue;}
     if(tk.k==='tpl_close'){dStk.pop();continue;}
     if(tk.k==='punc'){
      if(tk.v==='{'||tk.v==='('||tk.v==='['){dStk.push({kind:tk.v,decl:null});continue;}
      if(tk.v==='}'||tk.v==='};'||tk.v===')'||tk.v===']'){dStk.pop();continue;}
      if(top&&(!top.kind||top.kind==='{')&&tk.v===';'){
       const nx=nI2[j]>=0?toks[nI2[j]]:null;
       if(top.decl&&nx&&nx.k==='id'&&nx.v===top.decl&&(dStk.length===2||!(toks[j+1]?.k==='ws'&&toks[j+1].v.includes('\n')))){
        tk.v=',';for(let w=j+1;w<=nI2[j];w++)toks[w].v='';if(toks[nI2[j]+1]?.k==='ws')toks[nI2[j]+1].v='';continue;
       }
       top.decl=null;
      }
      continue;
     }
     if(top&&(!top.kind||top.kind==='{')&&tk.k==='id'&&(tk.v==='let'||tk.v==='const'||tk.v==='var')&&!top.decl){
      const pv=pI2[j]>=0?toks[pI2[j]]?.v:'';
      if(!pv||pv===';'||pv==='};'||pv==='{'||pv==='}')top.decl=tk.v;
     }
    }
    for(let j=0;j<toks.length;j++){
     if(toks[j].k!=='punc'||toks[j].v!==';')continue;
     const nx=nI2[j]>=0?toks[nI2[j]]:null;
     if(!nx||!((nx.k==='punc'&&(nx.v==='}'||nx.v==='};'))||nx.k==='tpl_close'))continue;
     const pv=pI2[j];if(pv<0)continue;
     const pvV=toks[pv].v;
     if(pvV==='{'||pvV===';'||pvV===':'||pvV==='else'||pvV==='do')continue;
     if(pvV===')'){
      let d=0,p0=-1;
      for(let q=pv;q>=0;q--){if(toks[q].k==='punc'){if(toks[q].v===')')d++;else if(toks[q].v==='('){d--;if(d===0){p0=q;break;}}}}
      const kw=p0>=0&&pI2[p0]>=0?toks[pI2[p0]].v:'';
      if(kw==='if'||kw==='for'||kw==='while'||kw==='with')continue;
     }
     toks[j].v='';
    }
    return toks.map(t=>t.v).join('');
   };
   const encZBlobs=str=>str.replace(/Z([12]?)\("((?:\\.|[^"\\])*)"(\)|,)/g,(full,z1,inner,end)=>{
    if(z1&&end!==',')return full;if(!z1&&end!==')')return full;
    let v;try{v=JSON.parse('"'+inner+'"');}catch{return full;}
    let enc=v;for(let idx=artDictLen;idx<dict.length;idx++)enc=enc.split(dict[idx]).join(_dCh(idx));
    const rep='Z'+z1+'('+JSON.stringify(enc)+end;
    return Buffer.byteLength(rep)<Buffer.byteLength(full)?rep:full;
   });
   const metaSeg=encZBlobs(runtimePrefix.slice(spS+spTag.length,codeStart).replace(/\bconst\b/g,'let'));
   let bodyJoined=metaSeg+minifyFnLocals(encZBlobs(newCode));
   const dOrder=dict.map((ph,oldIdx)=>({ph,oldIdx})).sort((a,b)=>a.ph.length-b.ph.length),oldToNew=new Int32Array(dict.length);
   dOrder.forEach((o,newIdx)=>{oldToNew[o.oldIdx]=newIdx;});
   const bpeDict=dOrder.map((o,j)=>{let s=o.ph;for(let k=j-1;k>=0;k--){const pk=dOrder[k].ph;if(_tB2(pk)>=3&&s.includes(pk))s=s.split(pk).join(_dCh(k));}return s;});
   bodyJoined=bodyJoined.replace(/[\u0100-\u07ff]/g,c=>_dCh(oldToNew[c.charCodeAt(0)-256]));
   const zSlots=[],zTpl=[];
   bodyJoined=bodyJoined.replace(/Z([12]?)\("((?:\\.|[^"\\])*)"(\)|,)/g,(full,z1,inner,end)=>{if(z1&&end!==',')return full;if(!z1&&end!==')')return full;const idx=zSlots.length;zSlots.push(JSON.parse('"'+inner+'"'));zTpl.push(0);return'\x01Z'+z1+'_'+idx+'\x00';});
   const extractZTpls=str=>{
    let outT='',iT=0;
    while(iT<str.length){
     const zP=str.indexOf('Z(`',iT);
     if(zP<0){outT+=str.slice(iT);break;}
     outT+=str.slice(iT,zP+3);let p=zP+3,cs=p;
     const putChunk=raw=>{if(raw.length<2||/[\\`]/.test(raw)){outT+=raw;return;}const idx=zSlots.length;zSlots.push(raw);zTpl.push(1);outT+='\x01T'+idx+'\x00';};
     while(p<str.length){
      if(str[p]==='\\'){p+=2;continue;}
      if(str[p]==='`'){putChunk(str.slice(cs,p));outT+='`';p++;break;}
      if(str[p]==='$'&&str[p+1]==='{'){
       putChunk(str.slice(cs,p));let d=1,q=p+2;
       while(q<str.length&&d>0){const tc=str[q];if(tc==='\\'){q+=2;continue;}if(tc==="'"||tc==='"'||tc==='`'){const qt=tc;q++;while(q<str.length){if(str[q]==='\\')q+=2;else if(str[q]===qt){q++;break;}else q++;}continue;}if(tc==='{')d++;else if(tc==='}')d--;q++;}
       outT+='${'+extractZTpls(str.slice(p+2,q-1))+'}';p=cs=q;continue;
      }
      p++;
     }
     iT=p;
    }
    return outT;
   };
   bodyJoined=extractZTpls(bodyJoined);
   const runBpePass=()=>{
    while(bpeDict.length<1792){
     const pCnt=new Map();
     for(let si=0;si<zSlots.length;si++){const s=zSlots[si],isTp=zTpl[si];for(let i=0;i<s.length;i++)for(let L=1;L<=18&&i+L<=s.length;L++){const p=s.slice(i,i+L);if(/[\x00\x01\r\x7f]/.test(p)||(isTp&&/[\\$`\n]/.test(p)))break;pCnt.set(p,(pCnt.get(p)||0)+1);}}
     for(let di=0;di<bpeDict.length;di++){const s=bpeDict[di];for(let i=0;i<s.length;i++)for(let L=1;L<=18&&i+L<=s.length;L++){const p=s.slice(i,i+L);if(/[\x00\x01\r\x7f]/.test(p))break;pCnt.set(p,(pCnt.get(p)||0)+1);}}
     const cands=[...pCnt.entries()].filter(([,c])=>c>=2).map(([p,c])=>{const b=_tB2(p);return{p,b,est:c*(b-2)-(b+_sepC(p))};}).filter(x=>x.b>=3&&x.est>0).sort((a,b)=>b.est-a.est).slice(0,160);
     let bestP='',bestG=0;
     for(const c of cands){const okTp=!/[\\$`\r\n]/.test(c.p),sc=_sepC(c.p);let h=0;for(let si=0;si<zSlots.length;si++){if(zTpl[si]&&!okTp)continue;const s=zSlots[si];let pos=0;while((pos=s.indexOf(c.p,pos))!==-1){h++;pos+=c.p.length;}}for(let di=0;di<bpeDict.length;di++){const s=bpeDict[di];let pos=0;while((pos=s.indexOf(c.p,pos))!==-1){h++;pos+=c.p.length;}}const g=h*(c.b-2)-(c.b+sc);if(g>bestG){bestG=g;bestP=c.p;}}
     if(bestG<1)break;
     const tok=_dCh(bpeDict.length),okTp=!/[\\$`\r\n]/.test(bestP);
     for(let i=0;i<zSlots.length;i++)if(!zTpl[i]||okTp)zSlots[i]=zSlots[i].split(bestP).join(tok);
     for(let di=0;di<bpeDict.length;di++)bpeDict[di]=bpeDict[di].split(bestP).join(tok);
     bpeDict.push(bestP);
    }
   };
   const pruneBpeDict=()=>{
    const nD=bpeDict.length,alive=new Uint8Array(nD).fill(1),freq=new Int32Array(nD);
    for(;;){
     freq.fill(0);
     for(let i=0;i<bodyJoined.length;i++){const k=bodyJoined.charCodeAt(i)-256;if(k>=0&&k<nD)freq[k]++;}
     for(let si=0;si<zSlots.length;si++){const s=zSlots[si];for(let i=0;i<s.length;i++){const k=s.charCodeAt(i)-256;if(k>=0&&k<nD)freq[k]++;}}
     for(let di=0;di<nD;di++)if(alive[di]){const s=bpeDict[di];for(let i=0;i<s.length;i++){const k=s.charCodeAt(i)-256;if(k>=0&&k<nD)freq[k]++;}}
     let bestK=-1,minNet=1;
     for(let k=0;k<nD;k++)if(alive[k]&&!/["\\$`\r\n]/.test(bpeDict[k])){const b=_tB2(bpeDict[k]),net=freq[k]*(b-2)-(b+_sepC(bpeDict[k]));if(net<=0&&net<minNet){minNet=net;bestK=k;}}
     if(bestK<0)break;
     alive[bestK]=0;const ch=_dCh(bestK),rep=bpeDict[bestK];
     if(bodyJoined.includes(ch))bodyJoined=bodyJoined.split(ch).join(rep);
     for(let si=0;si<zSlots.length;si++)if(zSlots[si].includes(ch))zSlots[si]=zSlots[si].split(ch).join(rep);
     for(let di=0;di<nD;di++)if(alive[di]&&bpeDict[di].includes(ch))bpeDict[di]=bpeDict[di].split(ch).join(rep);
    }
    const remap=new Int32Array(nD).fill(-1),next=[];
    for(let k=0;k<nD;k++)if(alive[k]){remap[k]=next.length;next.push(bpeDict[k]);}
    if(next.length===nD)return;
    const rw=s=>s.replace(/[\u0100-\u07ff]/g,c=>_dCh(remap[c.charCodeAt(0)-256]));
    bodyJoined=rw(bodyJoined);
    for(let si=0;si<zSlots.length;si++)zSlots[si]=rw(zSlots[si]);
    bpeDict.length=0;for(const s of next)bpeDict.push(rw(s));
   };
   runBpePass();pruneBpeDict();runBpePass();pruneBpeDict();
   let _1B='';for(let k=2;k<=8;k++)_1B+=String.fromCharCode(k);_1B+='\x0b\x0c';for(let k=14;k<=31;k++)_1B+=String.fromCharCode(k);_1B+='\x7f';
   if(_1B.length!==28)throw Error('bad _1B len');
   for(let i=0;i<28;i++){const k=_1B.charCodeAt(i);if((k>31?27:k>13?k-5:k>10?k-4:k-2)!==i)throw Error('bad _1B idx '+i);}
   const _fCh=idx=>idx<28?_1B[idx]:String.fromCharCode(228+idx);
   for(let step=0;step<28&&bpeDict.length<1792;step++){
    const nD=bpeDict.length,fq=new Int32Array(nD);
    for(let i=0;i<bodyJoined.length;i++){const k=bodyJoined.charCodeAt(i)-256;if(k>=0&&k<nD)fq[k]++;}
    for(let si=0;si<zSlots.length;si++){const s=zSlots[si];for(let i=0;i<s.length;i++){const k=s.charCodeAt(i)-256;if(k>=0&&k<nD)fq[k]++;}}
    for(let di=0;di<nD;di++){const s=bpeDict[di];for(let i=0;i<s.length;i++){const k=s.charCodeAt(i)-256;if(k>=0&&k<nD)fq[k]++;}}
    const th=[...fq].sort((a,b)=>b-a)[27]||0;
    const bg=new Map();
    for(let si=0;si<zSlots.length;si++){const s=zSlots[si],isTp=zTpl[si];for(let i=0;i+1<s.length;i++){const p=s.slice(i,i+2);if(!/[\x00-\x1f\\$`\x7f]/.test(p)&&!(isTp&&p.includes('\n')))bg.set(p,(bg.get(p)||0)+1);}}
    for(let di=0;di<bpeDict.length;di++){const s=bpeDict[di];for(let i=0;i+1<s.length;i++){const p=s.slice(i,i+2);if(!/[\x00-\x1f\\$`\x7f]/.test(p))bg.set(p,(bg.get(p)||0)+1);}}
    let bestP='',bestNet=th;
    for(const[p,c]of bg){const b=_tB2(p);if(c*(b-1)-(b+1)<=bestNet)continue;const okTp=!p.includes('\n');let h=0;for(let si=0;si<zSlots.length;si++){if(zTpl[si]&&!okTp)continue;const s=zSlots[si];let pos=0;while((pos=s.indexOf(p,pos))!==-1){h++;pos+=p.length;}}for(let di=0;di<bpeDict.length;di++){const s=bpeDict[di];let pos=0;while((pos=s.indexOf(p,pos))!==-1){h++;pos+=p.length;}}const net=h*(b-1)-(b+1);if(net>bestNet){bestNet=net;bestP=p;}}
    if(!bestP)break;
    const tok=_dCh(bpeDict.length),okTp=!bestP.includes('\n');
    for(let si=0;si<zSlots.length;si++)if(!zTpl[si]||okTp)zSlots[si]=zSlots[si].split(bestP).join(tok);
    for(let di=0;di<bpeDict.length;di++)bpeDict[di]=bpeDict[di].split(bestP).join(tok);
    bpeDict.push(bestP);
   }
   let adBuckets=null;
   {
    const nD=bpeDict.length,fq=new Int32Array(nD);
    for(let i=0;i<bodyJoined.length;i++){const k=bodyJoined.charCodeAt(i)-256;if(k>=0&&k<nD)fq[k]++;}
    for(let si=0;si<zSlots.length;si++){const s=zSlots[si];for(let i=0;i<s.length;i++){const k=s.charCodeAt(i)-256;if(k>=0&&k<nD)fq[k]++;}}
    for(let di=0;di<nD;di++){const s=bpeDict[di];for(let i=0;i<s.length;i++){const k=s.charCodeAt(i)-256;if(k>=0&&k<nD)fq[k]++;}}
    const byFq=Array.from({length:nD},(_,i)=>i).sort((a,b)=>fq[b]-fq[a]),top28=byFq.slice(0,28),bks=Array.from({length:10},()=>[]),rest=[];
    for(const idx of byFq.slice(28)){const s=bpeDict[idx];if(s.length>=1&&s.length<=9&&!/[\ud800-\udfff]/.test(s))bks[s.length].push(idx);else rest.push(idx);}
    const ord=[...top28,...bks.slice(1).flat(),...rest],o2n=new Int32Array(nD);
    ord.forEach((oldI,newI)=>{o2n[oldI]=newI;});
    const rwF=s=>s.replace(/[\u0100-\u07ff]/g,c=>_fCh(o2n[c.charCodeAt(0)-256]));
    bodyJoined=rwF(bodyJoined);
    for(let si=0;si<zSlots.length;si++)zSlots[si]=rwF(zSlots[si]);
    const nextD=ord.map(oldI=>rwF(bpeDict[oldI]));
    bpeDict.length=0;for(const x of nextD)bpeDict.push(x);
    if(top28.length===28)adBuckets=bks.slice(1).map(a=>a.length);
   }
   const _tAD=[...bpeDict],_tZ=s=>s.replace(/[\x02-\x08\x0b\x0c\x0e-\x1f\x7f\u0100-\u07ff]/g,c=>{let k=c.charCodeAt(0);k=k>255?k-228:k>31?27:k>13?k-5:k>10?k-4:k-2;return _tAD[k]=_tZ(_tAD[k]);});for(let i=0;i<_tAD.length;i++)_tZ(_tAD[i]);
   bodyJoined=bodyJoined.replace(/( ?)\x01Z([12]?)_(\d+)\x00/g,(_,sp,z1,idx)=>{const s=zSlots[+idx],tp=toZTpl(s);if(z1){const jc=sp+'Z'+z1+'('+JSON.stringify(s)+',',tc=sp+'Z'+z1+'('+tp+',';return Buffer.byteLength(tc)<=Buffer.byteLength(jc)?tc:jc;}const raw=_tZ(s),pl=JSON.stringify(raw),sq="'"+raw.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\n/g,'\\n').replace(/\r/g,'\\r')+"'",bestPl=Buffer.byteLength(sq)<Buffer.byteLength(pl)&&!/[\u2028\u2029\0]/.test(raw)?sq:pl,jc=sp+'Z('+JSON.stringify(s)+')',tc=sp+'Z'+tp,bestZ=Buffer.byteLength(tc)<=Buffer.byteLength(jc)?tc:jc;return Buffer.byteLength(bestPl)<=Buffer.byteLength(bestZ)?bestPl:bestZ;}).replace(/\x01T(\d+)\x00/g,(_,idx)=>zSlots[+idx]);
   if(bpeDict.some(x=>x.includes('\x01')))throw Error('unexpected \\x01 in bpeDict');
   const adExpr=(()=>{
    if(!adBuckets)return toZTpl(bpeDict.join('\x01'))+'.split("\\x01")';
    let pos=28;const bStrs=adBuckets.map(cnt=>{const chunk=bpeDict.slice(pos,pos+cnt).join('');pos+=cnt;return chunk;});
    const packed=[...bpeDict.slice(0,28),...bStrs,...bpeDict.slice(pos)].join('\x01');
    const ex='(p=>[...p.slice(0,28),...[..."123456789"].flatMap(n=>p[27+ +n].match(RegExp(".{"+n+"}","gs"))||[]),...p.slice(37)])('+toZTpl(packed)+'.split("\\x01"))';
    const chk=vm.runInNewContext(ex);
    if(chk.length!==bpeDict.length||chk.some((v,i)=>v!==bpeDict[i]))throw Error('_AD bucket unpack mismatch');
    return ex;
   })();
   const rawJoined=runtimePrefix.slice(0,adS)+'_AD='+adExpr+',Z='+bodyJoined;
   return renameTopTokens(rawJoined);
  })();
  const runtime=packedPrefix+'\n'+own('reader-startup.js')+'\n})();\n';
 new vm.Script(runtime,{filename:'reader-runtime.js'});const runtimeAsset=asset('reader-runtime','js',runtime);
 const packBootIds=ids=>{const raw=ids.join(' ');let s=raw;if(/[^a-z0-9 -]/.test(s))return JSON.stringify(s)+'.split(" ")';let A='';for(let k=2;k<=127;k++)if(k!==10&&k!==13&&k!==32&&k!==36&&k!==45&&(k<48||k>57)&&k!==92&&k!==96&&(k<97||k>122))A+=String.fromCharCode(k);for(let i=0;i<A.length;i++){const v=A.charCodeAt(i)-2;if(v-(v>7)-(v>10)-(v>29)-(v>33)-(v>42)-(v>54?10:0)-(v>89)-(v>93?27:0)!==i)throw Error('boot A idx '+i);}const d=[];for(let t=0;t<A.length;t++){const cnt=new Map();for(let i=0;i<s.length;i++)for(let L=2;L<=9&&i+L<=s.length;L++){const g=s.slice(i,i+L);cnt.set(g,(cnt.get(g)||0)+1);}let best='',gain=0;for(const[ph,c]of cnt){const g=c*(ph.length-1)-ph.length;if(g>gain){gain=g;best=ph;}}if(!best)break;s=s.split(best).join(A[d.length]);d.push(best);}let expr;if(d.length){const bks=Array.from({length:8},()=>[]);d.forEach((v,i)=>bks[v.length-2].push(i));const ord=bks.flat(),o2n=new Int32Array(d.length);ord.forEach((o,n)=>{o2n[o]=n;});const rw=x=>x.replace(/[^a-z0-9 -]/g,c=>{const v=c.charCodeAt(0)-2,ix=v-(v>7)-(v>10)-(v>29)-(v>33)-(v>42)-(v>54?10:0)-(v>89)-(v>93?27:0);return A[o2n[ix]];});const pk=bks.map(b=>b.map(i=>rw(d[i])).join('')).join('\x01'),s2=rw(s);expr='(()=>{let p=`'+pk+'`.split("\\x01"),d=[..."23456789"].flatMap((n,i)=>p[i].match(RegExp(".{"+n+"}","g"))||[]),u=x=>x.replace(/[^a-z0-9 -]/g,c=>{let v=c.charCodeAt(0)-2;return d[v-(v>7)-(v>10)-(v>29)-(v>33)-(v>42)-(v>54?10:0)-(v>89)-(v>93?27:0)];});d.forEach((v,i)=>d[i]=u(v));return u(`'+s2+'`).split(" ");})()';}else expr=JSON.stringify(s)+'.split(" ")';if(vm.runInNewContext(expr).join(' ')!==raw)throw Error('packBootIds mismatch');return expr;};
 const artIdsList=metadata.articles.map(a=>a.id);
 const trackEntriesExpr='{'+Object.entries(metadata.trackDefinitions).map(([k,{start}])=>{const ix=artIdsList.indexOf(start);return(/^[a-z]+$/.test(k)?k:JSON.stringify(k))+':'+(ix>=0?'A['+ix+']':JSON.stringify(start));}).join(',')+'}';
 const bootstrap=compactRuntimePrefix(minifyFnLocals(own('reader-bootstrap.js').replace('__VERSION__',JSON.stringify(version)).replace('__RUNTIME_URL__',JSON.stringify(runtimeAsset.url)).replace('__ARTICLE_IDS__',packBootIds(artIdsList)).replace('__TRACK_ENTRIES__',trackEntriesExpr)));
 new vm.Script(bootstrap,{filename:'reader-bootstrap.js'});const bootstrapAsset=asset('reader-bootstrap','js',bootstrap);
 function patchArticleHTML(html,route,{runtimeTags}={}){
  const id=route.match(/^\/article\/([a-z0-9-]+)\/$/)?.[1]||trackEntries[route];
  if(!id)return html; // Collections and dynamic practice routes keep the complete runtime.
  if(!metadata.articles.some(a=>a.id===id))throw Error('Unknown canonical article '+id);
  if(html.includes('id="reader-full-runtime"'))throw Error('Article already patched');
  runtimeTags=runtimeTags||[...html.matchAll(/<script defer src="(?:runtime-0[1-6]|reading-comfort|site-search|app)\.js[^\"]*"><\/script>/g)].map(m=>m[0]);
  if(runtimeTags.length!==9||runtimeTags.some(tag=>!html.includes(tag)))throw Error(id+': expected the final nine complete runtime tags');
  const before=html.match(/<!-- APP_START -->([\s\S]*?)<!-- APP_END -->/)?.[1];
  if(!before)throw Error(id+': missing full static article');
  html=html.replace(runtimeTags[0],'<!-- READER_RUNTIME_SLOT -->');for(const tag of runtimeTags.slice(1))html=html.replace(tag,'');
  html=html.replace('<!-- READER_RUNTIME_SLOT -->','<template id="reader-full-runtime">'+runtimeTags.join('')+'</template><script defer src="'+bootstrapAsset.url+'"></script>');
  if(html.match(/<!-- APP_START -->([\s\S]*?)<!-- APP_END -->/)?.[1]!==before)throw Error(id+': static surface changed');
  return html;
 }
 return {metadata,index,version,provenance,runtime,bootstrap,searchCatalogAsset,searchRouteAssets,searchShardAssets,searchSuggestions,searchKnowledgeCount,
  runtimeAsset,bootstrapAsset,patchArticleHTML,initialReaderJSBytes:bootstrapAsset.bytes+runtimeAsset.bytes};
}
module.exports={buildReader};
