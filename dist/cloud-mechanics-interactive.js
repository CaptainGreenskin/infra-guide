// Pure teaching models; independent hand-calculated cases are checked in scripts.
function cpuQuotaModel(period,quota,threads){
 const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
 if(!Number.isFinite(period)||!Number.isFinite(quota)||!Number.isInteger(threads)||period<=0||quota<=0||period>1000||quota>8000||threads<1||threads>8)return {error:en?'Period and quota must be positive (period ≤ 1000 ms, quota ≤ 8000 ms) and threads an integer in 1–8.':'周期、预算须为正数，线程数为 1–8 的整数；本模型限定周期≤1000ms、预算≤8000ms。'};
 const active=Math.min(period,quota/threads);
 return {period,quota,threads,active,idle:period-active,budgetCores:quota/period,usedCores:Math.min(threads,quota/period),unused:Math.max(0,quota-threads*period)};
}
function latencyModel(dns,tcp,tls,wait,body,reused=false){
 const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
 const values=[dns,tcp,tls,wait,body];if(values.some(n=>!Number.isFinite(n)||n<0||n>60000))return {error:en?'Enter finite phase durations between 0 and 60,000 ms.':'请输入 0–60000ms 的有限数值。'};
 const phases=reused?[0,0,0,wait,body]:values;let total=0;const cumulative=phases.map(n=>(total+=n));
 return {phases,cumulative,total,ttfb:cumulative[3],postTls:phases[3],reused};
}
const modelNumber=n=>Number(n.toFixed(2)).toString();
function quotaResultHTML(m){
 const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
 if(m.error)return '<p class="model-error">'+m.error+'</p>';
 if(en)return '<div class="model-values"><div><strong>'+modelNumber(m.budgetCores)+'</strong><span>Quota Cores (Q/P)</span></div><div><strong>'+modelNumber(m.active)+' ms</strong><span>Ideal Active Window</span></div><div><strong>'+modelNumber(m.idle)+' ms</strong><span>Throttled Wait</span></div></div><div class="quota-lanes">'+Array.from({length:m.threads},(_,i)=>'<div><span>Thread '+(i+1)+'</span><div class="quota-lane"><i style="width:'+modelNumber(m.active/m.period*100)+'%"></i></div></div>').join('')+'</div><p class="model-conclusion">Max CPU time per period: '+modelNumber(m.usedCores*m.period)+' CPU·ms; upper-bound average usage: '+modelNumber(m.usedCores)+' cores. '+(m.unused?'Current thread count cannot consume the full quota; the remaining '+modelNumber(m.unused)+' CPU·ms does not automatically roll over without burst configured.':'Concurrent threads share and drain the exact same cgroup CPU budget.')+'</p>';
 return '<div class="model-values"><div><strong>'+modelNumber(m.budgetCores)+'</strong><span>预算核数 Q/P</span></div><div><strong>'+modelNumber(m.active)+' ms</strong><span>理想运行窗口</span></div><div><strong>'+modelNumber(m.idle)+' ms</strong><span>等待下一周期</span></div></div><div class="quota-lanes">'+Array.from({length:m.threads},(_,i)=>'<div><span>线程 '+(i+1)+'</span><div class="quota-lane"><i style="width:'+modelNumber(m.active/m.period*100)+'%"></i></div></div>').join('')+'</div><p class="model-conclusion">每周期可用计算最多 '+modelNumber(m.usedCores*m.period)+' CPU·ms；平均实际使用上界 '+modelNumber(m.usedCores)+' 核。'+(m.unused?'当前线程数不足以消费全部预算，剩余 '+modelNumber(m.unused)+' CPU·ms 不等于真实内核会累计给下个周期。':'各运行带相加消费同一份组预算。')+'</p>';
}
function cpuQuotaWidget(){return '<section class="mechanism-widget" data-cpu-quota-lab aria-label="CPU 配额手算器"><h4>改变线程数，预算会增加吗？</h4><p>先预测，再改输入。假设组内线程持续可运行、能同时占用相应数量逻辑 CPU，周期开始额度完整；无 burst、祖先瓶颈或额外竞争。这是数学模型。</p><div class="model-inputs"><label>周期 P（ms）<input name="period" type="number" min="1" max="1000" value="100"></label><label>组预算 Q（CPU·ms）<input name="quota" type="number" min="1" max="8000" value="50"></label><label>可并行线程数 N<input name="threads" type="number" min="1" max="8" step="1" value="2"></label></div><div class="model-result" aria-live="polite">'+quotaResultHTML(cpuQuotaModel(100,50,2))+'</div></section>';}
const latencyNames=['DNS','TCP 建连','TLS 握手','请求至首字节','读取响应体'];
const latencyNamesEn=['DNS','TCP Handshake','TLS Handshake','Request → TTFB','Response Body'];
function latencyResultHTML(m){
 const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
 if(m.error)return '<p class="model-error">'+m.error+'</p>';
 let offset=0;
 if(en)return '<div class="model-values"><div><strong>'+modelNumber(m.ttfb)+' ms</strong><span>Start to First Byte (TTFB)</span></div><div><strong>'+modelNumber(m.postTls)+' ms</strong><span>'+(m.reused?'Warm Socket to TTFB':'Post-TLS to TTFB')+'</span></div><div><strong>'+modelNumber(m.total)+' ms</strong><span>Transfer Complete</span></div></div><ol class="latency-waterfall">'+m.phases.map((value,index)=>{const left=offset/(m.total||1)*100;offset+=value;return '<li><span>'+latencyNamesEn[index]+'</span><div><i class="phase-'+index+'" style="left:'+left+'%;width:'+(value/(m.total||1)*100)+'%"></i></div><small>'+modelNumber(value)+' ms</small></li>';}).join('')+'</ol><p class="model-conclusion">Cumulative timestamps: '+m.cumulative.map(n=>modelNumber(n)+' ms').join(' → ')+'. The '+modelNumber(m.postTls)+' ms before first byte still spans wire transit, RTT, queueing, and handler execution—not pure server CPU time.</p>';
 return '<div class="model-values"><div><strong>'+modelNumber(m.ttfb)+' ms</strong><span>从起点到首字节</span></div><div><strong>'+modelNumber(m.postTls)+' ms</strong><span>'+(m.reused?'就绪连接至首字节':'握手后至首字节')+'</span></div><div><strong>'+modelNumber(m.total)+' ms</strong><span>传输完成</span></div></div><ol class="latency-waterfall">'+m.phases.map((value,index)=>{const left=offset/(m.total||1)*100;offset+=value;return '<li><span>'+latencyNames[index]+'</span><div><i class="phase-'+index+'" style="left:'+left+'%;width:'+(value/(m.total||1)*100)+'%"></i></div><small>'+modelNumber(value)+' ms</small></li>';}).join('')+'</ol><p class="model-conclusion">累计时刻：'+m.cumulative.map(n=>modelNumber(n)+' ms').join(' → ')+'。首字节前的 '+modelNumber(m.postTls)+' ms 仍可能包含发送、往返、排队与处理，不等于服务器 CPU 时间。</p>';
}
function latencyWidget(){return '<section class="mechanism-widget" data-latency-lab aria-label="传输时间瀑布推导"><h4>累计时刻与阶段耗时分别是多少？</h4><p>独立合成例：单次顺序传输，省略 pretransfer 准备差值、代理、重定向与重试。选择复用表示同源连接已存在且名称已解析，不只是 TLS 会话恢复。</p><div class="model-inputs"><label>连接路径<select name="connection"><option value="new">新建 TLS 连接</option><option value="reuse">复用已存在连接</option></select></label>'+[['dns','DNS',20],['tcp','TCP',30],['tls','TLS',40],['wait','请求至首字节',120],['body','响应体',40]].map(([name,label,value],index)=>'<label>'+label+'（ms）<input name="'+name+'" type="number" min="0" max="60000" value="'+value+'"'+(index<3?' data-setup-phase':'')+'></label>').join('')+'</div><div class="model-result" aria-live="polite">'+latencyResultHTML(latencyModel(20,30,40,120,40))+'</div></section>';}
function initCloudMechanics(){
 document.querySelectorAll('[data-cpu-quota-lab]').forEach(root=>{
  const update=()=>{const read=name=>{const value=root.querySelector('[name="'+name+'"]').value;return value===''?NaN:Number(value)};root.querySelector('.model-result').innerHTML=quotaResultHTML(cpuQuotaModel(read('period'),read('quota'),read('threads')));};
  root._syncMechLang=()=>{
   const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
   root.setAttribute('aria-label',en?'Cgroup CPU Quota Calculator':'CPU 配额手算器');
   const h4=root.querySelector('h4'),p=root.querySelector(':scope > p'),lbls=root.querySelectorAll('.model-inputs label');
   if(h4){if(h4.dataset.zhText===undefined)h4.dataset.zhText=h4.textContent;h4.textContent=en?'Interactive Cgroup CFS Lab: Does Adding Threads Increase Your CPU Quota?':h4.dataset.zhText;}
   if(p){if(p.dataset.zhText===undefined)p.dataset.zhText=p.textContent;p.textContent=en?'Predict before changing parameters. Assumes runnable threads occupy up to N logical CPUs concurrently with full initial period quota (no burst, ancestor throttling, or external contention).':p.dataset.zhText;}
   const enLbls=['Period P (ms)','Cgroup Quota Q (CPU·ms)','Runnable Threads N'];
   lbls.forEach((l,idx)=>{if(l.firstChild?.nodeType===3){if(!l.dataset.zhLbl)l.dataset.zhLbl=l.firstChild.nodeValue;l.firstChild.nodeValue=en?enLbls[idx]:l.dataset.zhLbl;}});
   update();
  };
  root.querySelectorAll('input').forEach(input=>input.addEventListener('input',update));
  root._syncMechLang();
 });
 document.querySelectorAll('[data-latency-lab]').forEach(root=>{
  const update=()=>{const read=name=>{const value=root.querySelector('[name="'+name+'"]').value;return value===''?NaN:Number(value)},reused=root.querySelector('select').value==='reuse';root.querySelectorAll('[data-setup-phase]').forEach(input=>input.disabled=reused);root.querySelector('.model-result').innerHTML=latencyResultHTML(latencyModel(read('dns'),read('tcp'),read('tls'),read('wait'),read('body'),reused));};
  root._syncMechLang=()=>{
   const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
   root.setAttribute('aria-label',en?'HTTP/TLS Latency Waterfall Calculator':'传输时间瀑布推导');
   const h4=root.querySelector('h4'),p=root.querySelector(':scope > p'),lbls=root.querySelectorAll('.model-inputs label'),opts=root.querySelectorAll('select[name="connection"] option');
   if(h4){if(h4.dataset.zhText===undefined)h4.dataset.zhText=h4.textContent;h4.textContent=en?'Interactive Latency Waterfall: Cumulative Timestamps vs. Phase Durations':h4.dataset.zhText;}
   if(p){if(p.dataset.zhText===undefined)p.dataset.zhText=p.textContent;p.textContent=en?'Single sequential request model (omitting local pretransfer overhead, proxies, redirects, and retries). Warm connection reuse skips DNS, TCP, and TLS handshakes.':p.dataset.zhText;}
   const enLbls=['Connection Path','DNS (ms)','TCP (ms)','TLS (ms)','Request → TTFB (ms)','Response Body (ms)'];
   lbls.forEach((l,idx)=>{if(l.firstChild?.nodeType===3&&enLbls[idx]){if(!l.dataset.zhLbl)l.dataset.zhLbl=l.firstChild.nodeValue;l.firstChild.nodeValue=en?enLbls[idx]:l.dataset.zhLbl;}});
   const enOpts=['New TLS Connection','Reuse Warm Connection'];
   opts.forEach((o,idx)=>{if(enOpts[idx]){if(o.dataset.zhText===undefined)o.dataset.zhText=o.textContent;o.textContent=en?enOpts[idx]:o.dataset.zhText;}});
   update();
  };
  root.querySelectorAll('input,select').forEach(input=>input.addEventListener('input',update));
  root.querySelector('select').addEventListener('change',update);
  root._syncMechLang();
 });
}
