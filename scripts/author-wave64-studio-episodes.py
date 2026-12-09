#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Add 6 Wave 64 Season 3 Animated Studio episodes (A39, A40, C42, C43, C44, G18),
English episode companions, bilingual 0-CJK SVG stages in player.js, and Tingting -16 LUFS .m4a audio tracks."""
from __future__ import annotations
import json
import re
import shutil
import subprocess
import tempfile
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COURSE_SRC = ROOT / "src" / "course"
DIST_AUDIO = ROOT / "dist" / "course-audio"
NODE_BIN = "/Users/liulihan/Tools/node/node-v23.9.0-darwin-arm64/bin/node"
FFMPEG = shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg"
SAMPLE_RATE = 48000

AI_NEW_JS = """          ,
          {
            id: 'A39', title: '硅光共封装CPO、全光交换OCS与百千瓦液冷供电协同',
            lead: '突破高速铜缆损耗墙与面板光模块发热死局：用芯片边共封装硅光砍掉七成光功耗，靠微镜全光交换十二毫秒绕障，并协同高压母排超级电容与温水冷板稳住百千瓦机柜。',
            reading: { href: '/article/cpo-ocs-liquid-power/#section-2', label: '继续读：共封装硅光与外置激光源热解耦、全光电路交换与百千瓦冷板热平衡' },
            evidence: { kind: '本机实验', text: '对应正文五百七十六口硅光节电十千瓦、七十二卡同步功率阶跃与冷板流量核算实验。' },
            question: '当单柜塞进七十二张显卡、配五百七十六个一点六太比特光端口时，为什么传统可插拔光模块光自己就要吃掉近十四千瓦，而且集合通信刚结束那八十微秒差点把整柜电源拉塌掉电？',
            answer: '因为长距离主板走线损耗逼着每个光模块塞进二十四瓦高功耗重定时芯片！而七十二张卡在通信栅栏结束瞬间微秒级齐跳满载，开关电源根本来不及响应六十八千瓦陡峭抽流。',
            steps: [
              oStep('01 · 两百二十四吉高速信号走线墙与面板光模块二十四瓦发热死局', '三十厘米主板铜线衰减三十五分贝，五百七十六只模块狂吞十三点八千瓦挤爆面板散热', '当单通道电信号飙升至两百二十四吉高频时，穿过三十厘米交换机主板走线后眼图已彻底闭合，逼得传统可插拔光模块内部必须塞进二十四瓦高耗数字信号芯片，整柜五百七十六口白烧近十四千瓦且面板高温频频引发链路闪断！', '前面板一厘米缝隙塞满滚烫光模块，已成为智算交换机头号故障源。', 's3-a39-dspwall', '量化超高频铜走线插损导致的传统可插拔光模块功耗爆炸与面板热岛闪断瓶颈。'),
              oStep('02 · 共封装硅光贴近交换芯片省电七成，外置盲插激光源巧妙解耦寿命', '光调制引擎搬进芯片基板十五毫米内砍掉重定时芯片，怕热激光器留冷风面板随坏随换', '共封装光学将硅光调制器直接封装在交换主芯片边缘十五毫米内，单口功耗骤降至六点五瓦，单柜立省十点零八千瓦！同时把最怕高温老化的连续波激光器拆成前面板冷风区可热插拔模块，彻底打消坏一颗激光器报废整块主芯片的顾虑。', '有源易损件在冷区热插拔、无源硅光贴近芯片，兼得超低功耗与极简运维。', 's3-a39-cpo', '拆解共封装硅光引擎与前面板外置可热插拔激光源在功耗削减与热失效解耦上的精妙分工。'),
              oStep('03 · 核心层微机电全光电路交换：零光电转换功耗，十二毫秒动态绕开坏柜', '二维微反射镜在自由空间物理折射光束，免除核心层电交换双倍模块与速率升级包袱', '汇聚核心层引入微机电全光电路交换机后，内部完全不拆数据包也不做光电转换，直接偏转微反射镜把入纤光子折射进出纤；不仅单比特转发零功耗、平滑兼容未来速率翻倍，更能按并行作业塑形环网并在十二毫秒内绕开故障机柜！', '机柜顶保留纳秒分组电交换、跨柜大动脉走毫秒全光电路，各司其职绝配协同。', 's3-a39-ocs', '掌握微机电全光电路交换机零光电转换物理反射机制、速率透明红利与十二毫秒在线拓扑重配。'),
              oStep('04 · 五十四伏母排超级电容削平微秒冲击，温水冷板严守露点加三度红线', '储能电容顶住七十二卡六十八千瓦同步抽流，每分钟一百三十四升冷却液带走八成八热负荷', '七十二张显卡走出通信屏障同时开火会在八十微秒内拉起六十八点四千瓦脉冲，必须靠五十四伏母排并联超级电容瞬时放电稳压；散热侧以每分钟一百三十四点五升冷板液冷带走核心热量，并实时联动湿度严守供液高于露点三度严防结露短路！', '电源架置顶配无滴漏盲插快换头，筑牢百千瓦硅光液冷底座最后一道物理防线。', 's3-a39-powercool', '贯通高压直流母排超级电容微秒削峰、冷板热力学流量核算与高于露点三度的防凝露铁律。')
            ]
          },
          {
            id: 'A40', title: '多头潜空间注意力MLA、双向流水DualPipe与跨机KV记忆池',
            lead: '击穿长上下文解码显存墙与跨机专家通信墙：用五百一十二维低秩潜投影与矩阵吸收压缩五十七倍键值显存，靠双向对冲流水掩盖通信，并打通跨机零拷贝记忆池。',
            reading: { href: '/article/mla-dualpipe-kv-pool/#section-2', label: '继续读：低秩潜投影矩阵吸收推导、解耦旋转编码与跨机远程内存记忆池' },
            evidence: { kind: '本机实验', text: '对应正文六十层六万四千词元显存从两百四十吉压至四点二二吉、双向气泡腰斩与首字提速实验。' },
            question: '跑一条六万四千词元长对话时，传统多头注意力单会话就要吃掉两百四十吉显存连整张卡都装不下，为什么多头潜空间注意力能把它压到四点二二吉还不掉精度、甚至让跨机器秒传缓存变成现实？',
            answer: '因为它不靠粗暴砍头数，而是把百余头的键值联合压进五百一十二维共享潜向量，并在解码期利用矩阵结合律把解压矩阵提前吸收进查询矩阵里免展开直读！体积缩小五十七倍后跨高速网卡搬运只需不到零点一秒！',
            steps: [
              oStep('01 · 长文本自回归解码显存带宽双高墙：传统多头缓存单条撑爆整张显卡', '六十层百余头存满三万两千元素每词元，六万四千长文独占两百四十吉显存堵死带宽', '自回归解码每吐一个字都要把全部历史键值缓存从高带宽显存完整搬进计算核：标准多头注意力跑一条六万四千词元会话就要独占两百四十吉显存，而分组查询硬让十六个头共用一份键值虽压到十五吉，继续砍头却会严重损伤长文细粒度检索精度！', '既要百余头独立子空间的丰富表达力，又要比分组查询更极致的显存体积。', 's3-a40-kvwall', '对比标准多头、分组查询与低秩潜空间注意力在长上下文显存占用与多头表达秩上的核心矛盾。'),
              oStep('02 · 低秩潜向量矩阵吸收绝技与六十四维解耦旋转位置编码旁路', '解压矩阵右乘并入当前单字查询免展开历史，拆出轻量共享旋转键攻克乘法不可交换关', '多头潜空间注意力将全部键值压进五百一十二维潜向量驻留显存，解码时利用矩阵乘法结合律把上投影矩阵提前吸收进当前单词查询中直接点积，全程零历史展开！同时单列一条六十四维全头共享的解耦旋转位置旁路，把单会话显存狂压五十七倍至四点二二吉！', '预填充期切回显式展开跑高吞吐算子，解码期切矩阵吸收省带宽，双模态无缝配合。', 's3-a40-mla', '推导解码期矩阵结合吸收免展开机制，以及分离六十四维解耦旋转位置编码的线性代数必然性。'),
              oStep('03 · 混合专家训练双向对称流水排程：腰斩空转气泡并百分百藏住跨机通信', '从流水线首尾两端对冲喂入微批填平启停空洞，用本地密集矩阵乘掩盖跨节点专家分发', '千亿混合专家模型跨机训练时面临单向流水头尾气泡与跨节点全重排通信双杀；双向对称流水在首尾镜像挂载权重并对向注入两股微批流，不仅把八级流水气泡从近一成八腰斩至百分之八点五，更在双微批交错槽内用密集计算完全掩盖跨机专家收发！', '需评估双份镜像层参数静态显存开销，在大规模专家分片集群上收益最为极致。', 's3-a40-dualpipe', '拆解双向对称流水线对冲消除启停三角气泡，并在单步微批内重叠跨机专家通信与本地矩阵计算。'),
              oStep('04 · 四点二二吉轻量潜缓存打通跨机记忆池：三百一十毫秒零拷贝拉回免重算', '汇集全集群空闲主机内存与高速闪存织成全局前缀池，单边远程内存直读首字提速十五倍', '以前搬运两百四十吉长缓存跨四百吉网卡要堵死五秒多比原地重算还慢；如今压到四点二二吉后跨网飞越仅需九十三毫秒！把全机房主机内存连成全局记忆池，长对话跨节点调度时直接零拷贝拉回历史潜态，首字延迟从近五秒骤降至三百一十毫秒！', '全局块哈希必绑模型权重指纹与租户盐值，热门前缀自动跨机架扩散防网卡拥塞。', 's3-a40-kvpool', '构建基于远程直接内存访问的跨机主机内存键值池，配合热点多副本与拥塞折返消除长对话重算。')
            ]
          }"""

CLOUD_NEW_JS = """          ,
          {
            id: 'C42', title: '可编程内核调度sched_ext与大页内存HugeTLB防抖架构',
            lead: '铲除大内存低延迟服务的两大隐形内核税：用两兆与一吉预留大页将快表覆盖扩张五百倍并根除透明大页四十毫秒规整尖峰，再热加载字节码调度器锁住末级缓存热度。',
            reading: { href: '/article/sched-ext-hugepages/#section-2', label: '继续读：硬件大页快表短路、透明大页同步规整陷阱与字节码末级缓存队列' },
            evidence: { kind: '本机实验', text: '对应正文百二十八吉工作集快表覆盖扩张五百一十二倍、两百三十三倍消峰与局部派发实验。' },
            question: '一台百二十八吉内存的检索主机明明一字节磁盘交换都没发生，为什么处理器却有两成算力白烧在查页表上，而且开着默认全局透明大页跑了两周后每隔几分钟就爆出四十毫秒卡死毛刺？',
            answer: '因为四千字节小页切成三千三百万页表项瞬间击穿仅八兆覆盖面的快表！而内存碎片化后全局透明大页会在请求线程里同步加锁搬移物理页凑大页，一搬家业务线程当场卡死四十多毫秒！',
            steps: [
              oStep('01 · 三千三百万小页击穿八兆快表：四级页表串行遍历偷走两成处理器算力', '百二十八吉内存随机访存九成九未命中快表，每次被迫连翻四级主存页表甚至虚机二十四次', '在默认四千字节小页下映射百二十八吉内存需要三千三百五十五万张页，而处理器二级快表只能记住八兆字节地址；面对指针跳跃的图检索或缓存池，几乎每次访存都击穿快表触发硬件四级页表串行查主存，白白吞掉整核两成以上周期！', '在开启二维扩展页表的虚拟机里，一次快表穿透更是恶化为二十四次内存读取。', 's3-c42-tlbwall', '核算百吉大内存工作集在标准小页下的快表覆盖半径缺口与四级硬件页表遍历算力损耗。'),
              oStep('02 · 揪出四十毫秒神秘尾延迟真凶：全局透明大页运行碎片化后的同步搬家风暴', '机器久跑内存碎成奶酪后缺页触发前台同步规整，加锁挪页加全核刷快表瞬间冻住在线请求', '很多团队图省事打开全局透明大页，刚开机时顺风顺水，跑上两周物理内存被网络缓冲切碎后噩梦降临：业务线程分配内存触发缺页时，内核竟在当前请求线程里同步加锁搬移几百张活动小页腾挪连续空间并广播全核快表刷新，尾延迟瞬间炸到四十二毫秒！', '通用堆内存必须切为按需建议模式，碎片不足立刻无阻塞退回小页交后台异步整理。', 's3-c42-thptrap', '剖析全局透明大页在物理内存碎片化后触发同步内存规整与跨核快表冲刷中断的卡顿机理。'),
              oStep('03 · 启动期预留两兆与一吉静态大页池：快表覆盖暴涨五百倍，尾延迟稳守亚毫秒', '在页表中间层直接短路终结翻译，覆盖半径跃升四吉乃至百吉全命中且免除页回收扫描', '核心大内存池绑定启动期静态预留的两兆或一吉大页后，硬件在第三或第二级页目录直接终结翻译，快表覆盖半径暴涨五百一十二倍，一吉巨页更只需一百二十八项即可全覆盖零未命中，分配尾延迟压回零点一八毫秒，还顺带省下近两吉页结构元数据！', '注意静态大页专款锁定不可被普通容器借用，须按容器配额精算并按双路节点对称划拨。', 's3-c42-hugetlb', '落地启动期静态预留大页池与页表元数据折叠优化，达成五百倍快表扩张与亚毫秒稳态尾延迟。'),
              oStep('04 · 热加载可编程内核调度器：按末级缓存簇派发线程，三十秒看门狗保底零变砖', '无需重编内核毫秒级注入领域调度字节码，同芯粒热核流转提速七倍且饥饿自动退回默认内核', '现代多芯粒处理器单插槽内分十几个独立末级缓存簇，通用均衡乱迁唤醒线程会让热缓存全部作废；借助主线可编程扩展调度类，在线注入字节码为每个缓存簇建专属派发队列锁住局部性提速七点七倍，更有内核三十秒看门狗在任何任务饥饿时自动卸载无损退回默认调度器！', '自定义分层队列务必为节点守护进程、路由协议与远程运维通道预留保底带宽。', 's3-c42-scx', '运用字节码可编程内核调度器构建末级缓存局部派发队列，并依托内核看门狗保障线上灰度零死锁。')
            ]
          },
          {
            id: 'C43', title: '存算分离数据库内核：日志即数据库、多版本页服务与秒级分支',
            lead: '彻底切除无状态计算节点刷脏页负担：仅发百字节重做日志交三副本安全守卫仲裁减负六十四倍，靠分层页服务器按位点实时拼页，十四毫秒零拷贝派生五十套隔离测试分支。',
            reading: { href: '/article/serverless-wal-pageserver/#section-2', label: '继续读：无状态计算去刷脏页手术、日志安全守卫仲裁与多版本写时复制分支' },
            evidence: { kind: '本机实验', text: '对应正文百二十八字节纯日志网络减负六十四倍与两千四百吉大库五十测试分支省盘九成八实验。' },
            question: '把两千四百吉的生产关系数据库克隆出五十套完全隔离的自动化测试与智能体沙箱环境，传统备份恢复要等好几个小时并多烧一百二十太字节硬盘，存算分离内核怎么在十四毫秒内零拷贝办到？',
            answer: '因为计算节点根本不存盘也不刷脏页，后台多版本页服务器沿日志序列号保留不可变历史层；开新分支就像代码建分支一样只写一条十四毫秒的分叉位点指针，未改数据共享父层、新写数据独立追加！',
            steps: [
              oStep('01 · 单体数据库上云的三重写入放大死结：改一百字节却跨网狂刷八千字节脏页', '防撕裂全页写加后台检查点刷脏页再乘云盘三副本，锁死网络带宽更封死秒级克隆弹性', '把传统单机数据库直接挂上网络云盘时，哪怕只改一行一百二十八字节的计数器，为了防断电半页撕裂先得往日志塞八千字节全页镜像，几分钟后检查点又要跨网络刷写八千字节脏页，云盘底层再复制三份，几十倍无效流量把弹性彻底锁死！', '主从只读扩容也得全量复制几太字节物理块盘，夜间空闲更没法缩容停机省钱。', 's3-c43-wafwall', '拆解传统共享无状态数据库挂载网络云盘时的全页写、检查点脏页刷盘与多副本复制放大困局。'),
              oStep('02 · 奉行日志即数据库铁律：计算节点脏页直扔不写回，跨区守卫仲裁减负六十四倍', '彻底切除计算层刷脏页职责，仅流式吐出百二十八字节重做记录经多数派落盘即刻提交', '新一代存算分离内核对计算节点动了外科瘦身手术：完全砍掉检查点刷脏页与全页写！只要某张脏页对应的一百二十八字节变更日志已被跨可用区日志安全守卫多数派确认落盘，内存淘汰时直接把脏页丢掉零写回，跨网写入流量立砍六十四倍！', '安全守卫节点仅用高速闪存顺序追加最新日志尾，待下游归档对象存储后即刻截断回收。', 's3-c43-safekeeper', '确立预写日志即数据库唯一持久源契约，通过跨区轻量多数派仲裁实现六十四倍网络写减负。'),
              oStep('03 · 多版本页服务器按位点实时拼页：基线镜像层叠增量重做层直通廉价对象存储', '缓存未命中发起带精确日志序列号的读页调用，微秒级重放寥寥数条增量算子还原完整页', '无状态计算节点遇到缓存未命中时，向后端多版本页服务器发送带时间位点的读页请求；页服务器在不可变二维索引上定位最近的基线镜像层快照，顺序涂抹上方几条增量重做算子微秒级拼出八千字节数据页，并将冷切片全部沉入廉价高可靠对象存储！', '计算宿主机本地闪存同时挂载大号本地文件页缓存，掩盖远端微秒网络读取延迟。', 's3-c43-pageserver', '掌握多版本页服务器基线镜像层与增量重做层的二维组织结构及按位点即时物化数据页机制。'),
              oStep('04 · 十四毫秒零拷贝数据库分支与空闲缩零：五十套生产级测试沙箱立省九成八硬盘', '仅新建一条指向父时间线分叉位点的元数据引用，读写双向物理隔离且夜间自动休眠归零', '由于历史不可变层从不原地覆写，为两千四百吉生产库派生一条测试分支只需写入一条祖先位点指针，十四毫秒零数据搬运即刻就绪！五十个并发沙箱总占用从一百二十二太字节骤降至两千四百四十八吉，省下九成八容量，空闲五分钟还能自动休眠算力账单归零！', '务必给临时测试分支绑定自动过期时间防锁死父库垃圾回收，并在入口配事务级连接池。', 's3-c43-branching', '兑现基于日志位点指针的毫秒级写时复制数据库分支、空闲缩容至零唤醒与分支过期垃圾回收护栏。')
            ]
          },
          {
            id: 'C44', title: '无边车eBPF服务网格与组合混洗分片单元化容灾架构',
            lead: '终结两万服务线性规则链卡顿与跨可用区全局毒丸共死：在建连系统调用源头零转换直连目标容器，用大素数环稳住流式长连接，并借六十四选四混洗分片将爆炸半径压缩近四万倍。',
            reading: { href: '/article/cilium-ebpf-cell-architecture/#section-2', label: '继续读：套接字入口虚拟地址翻译、大素数一致性哈希环与组合混洗分片推导' },
            evidence: { kind: '本机实验', text: '对应正文两万服务四十倍查表提速与六十四选四构造六十三万五千虚拟单元隔离实验。' },
            question: '集群涨到两万个服务和十万容器后不仅转发变慢、边车代理白吃八太字节内存，更可怕的是明明部署了同城三可用区，为什么一个租户发来触发死锁的毒丸请求照样在半分钟内打挂全站百分之百客户？',
            answer: '因为线性防火墙规则每包硬扫上万条链！而三可用区共享同一套控制面与无隔离网关池时，毒丸请求超时自动重试会像传染病一样把三个区的节点挨个毒死，必须靠密封单元加组合混洗分片锁死传染链！',
            steps: [
              oStep('01 · 两万服务线性防火墙规则链死亡螺旋，十万边车代理白吞八太字节内存巨税', '每建一连顺序比对上万条规则耗三十八微秒，刷表争锁卡顿数秒且每跳四穿本机环回栈', '当集群规模突破两万个服务时，传统线性规则链每转发一笔新连接都要耗费三十八微秒逐条匹配，任一容器扩缩容更要全量序列化几十万条规则争抢内核大锁；叠加每容器硬塞一个七层边车代理，四次环回栈折返加八太字节空载内存底噪让集群不堪重负！', '看清九成东西向需求只是四层加密与身份鉴权，根本犯不着每容器养一个七层解析器。', 's3-c44-iptwall', '剖析超大规模集群中线性规则链查找退化、全量规则刷新锁争用与每容器边车代理的内存延迟重税。'),
              oStep('02 · 套接字系统调用源头原地改写虚拟地址，驱动层大素数一致性哈希守住长连接', '尚未发出第一枚握手包即直译目标容器地址提速四十倍，六万五千素数槽扩容零断流', '现代内核数据面直接在应用发起连接系统调用的纳秒级源头查哈希表，原地把目标虚拟服务地址替换成真实健康容器地址，压至零点九五微秒提速四十倍且全程零逐包地址转换！边缘入口驱动层则跑六万五千五百三十七槽大素数哈希环，节点扩缩容时九成九流式长连接纹丝不动！', '容器下线时配合内核主动销毁粘滞套接字钩子，通知长连接客户端毫秒级平滑重连新节点。', 's3-c44-socketlb', '掌握系统调用源头地址翻译消灭逐包转换税，以及驱动层大素数一致性哈希保护流式长连接机制。'),
              oStep('03 · 无边车分层服务网格：四层零信任加密下沉宿主机内核，七层代理按需共享', '内核线速隧道结合加密工作负载身份包揽九成安全流量，立省八成五网格基础设施内存', '无边车架构将四层双向加密与身份网络策略彻底下沉进宿主机内核高速隧道与字节码钩子，业务容器内部零附加代理进程；仅当个别接口确需按路径灰度或词元限流时，才按需引流至节点或命名空间共享的七层网关，一口气归还八成五以上昂贵服务器内存！', '持续监控内核预分配连接跟踪哈希表水位，峰值前及时调高上限严防表满静默驱逐。', 's3-c44-sidecarless', '构建四层内核直通加密与七层按需共享代理的分层无边车服务网格，消除每容器代理内存底噪。'),
              oStep('04 · 密封单元化加六十四选四组合混洗分片：不添一台机器斩获近四万倍毒丸隔离', '拒绝跨区共享命运，六十三万五千种虚拟四节点组合把无辜陪葬率压至百万分之一点五', '为根治跨可用区毒丸请求全局共死，顶层按密封单元切分并按波次金丝雀发布；更进一步在六十四节点池内为每租户随机哈希分配专属四节点虚拟组合，凭组合数学变出六十三万五千三百七十六个虚拟单元！毒丸打满四节点时邻居完全重合断服率从百分之六点二五骤降至百万分之一点五七！', '顶层薄路由层严禁查任何共享数据库，客户端健康绕行须卡死一成重试预算防重试风暴。', 's3-c44-shuffle', '运用密封容灾单元与组合数学混洗分片，在零机器增量下将多租户毒丸故障爆炸半径压缩近四万倍。')
            ]
          }"""

AGENT_NEW_JS = """          ,
          {
            id: 'G18', title: '多模态计算机操控SoM视觉锚定、静默屏障与验证器模型级联',
            lead: '锻造既稳准狠又省七成账单的图形界面智能体底座：用无障碍数字角标与界面静默屏障根治高分屏误点，靠不可变帧账本时间旅行调错，并以确定性验证器驱动大小模型级联。',
            reading: { href: '/article/multimodal-computer-use-cascades/#section-2', label: '继续读：无障碍数字角标锚定、百八十毫秒静默屏障与外部验证器级联经济学' },
            evidence: { kind: '本机实验', text: '对应正文十八步任务视觉词元压缩三点二倍与验证器引导大小模型级联省钱七成一实验。' },
            question: '让多模态智能体直接看四千像素全屏截图操控企业后台网页，为什么十八步操作光图片就烧掉六万多词元、细小按钮还老点歪一成五，而且全程绑死旗舰大模型每单成本贵得没法大规模上线？',
            answer: '因为高分屏逻辑与物理像素缩放错位加上动画没停稳抢点必然点歪！而近八成填表翻页本来就是常规体力活，用外部确定性验证器把关让轻量快模型打头阵、难例再升旗舰模型，账单当场立省七成一！',
            steps: [
              oStep('01 · 原生四千像素截图操控双高墙：六万视觉词元刷爆窗口，高分屏缩放点偏一成五', '每步硬塞三千六百视觉词元拖慢首字，相邻十八像素保存与删除图标毫厘之差酿成大祸', '直接每步截一张四千像素高清全屏图喂给模型猜物理坐标，十八步跨页工单下来光图像就吞掉六万四千八百词元；更凶险的是高分屏两倍缩放与工具栏密集小图标叠加，哪怕连续坐标回归只偏百分之一，也会造就一成五的致命误点率！', '反过来全塞几万词元原始网页源码又会对画布图表与桌面原生窗口彻底失明。', 's3-g18-pixelwall', '剖析纯原始高分屏截图堆叠导致的视觉词元预算爆炸与高像素密度缩放坐标漂移误点瓶颈。'),
              oStep('02 · 无障碍树数字角标双模态锚定配两帧滑窗：词元立砍三倍，点击失误压进百分之一', '可见交互控件贴醒目编号标签并配千分比归一化网格，旧截图自动坍缩为精炼文本差异', '现代图形操控宿主将视觉画面与无障碍结构树深度融合：在可交互按钮输入框上直接绘制高对比度数字角标并附精简文本字典，把脆弱的猜像素变成稳健的按号点选，无结构画布区则统一采用千分比相对坐标；配合只留最近两帧带标图的滑窗，视觉词元立砍三点二倍！', '遇到四百格密集电子表格时限流前六十显著外框并提供局部高清放大，严防角标自遮挡。', 's3-g18-som', '融合无障碍树数字角标锚定、千分比相对坐标与两帧视觉滑动窗口，兼得三倍降本与亚百分点高精度。'),
              oStep('03 · 百八十毫秒界面静默屏障加点击前即时命中复核，不可变帧账本兑现时间旅行回放', '等网络请求与画面哈希彻底停稳再拍照，落指前毫秒核验防弹窗顶替并全帧存证秒级复现', '无数线上误触源于下拉动画刚滑一半或异步退款弹窗突然顶替了原本保存按钮的坐标！宿主强制等待网络、结构变更与画面哈希三路连续静默一百八十毫秒才采样，点击前最后一微秒复核顶层命中身份；同时将全部外部快照录入内容寻址账本，支持快进到任意第十六步分叉秒级复现死循环！', '凡触及支付、删除、外发等不可逆终态写动作，一律拦截转入确认门禁绝不盲点。', 's3-g18-quiescence', '建立百八十毫秒界面静默屏障、派发前命中身份复核与内容寻址轨迹账本，根治异步竞态与排障不可复现。'),
              oStep('04 · 铁面外部确定性验证器引导大小模型级联：绝不信小模型盲目自信，单单立省七成一', '快模型白菜价承接七成八常规步，参数违约或画面原地打转秒升旗舰模型兜底保九成九精度', '千万别看小模型自己的输出概率分决定升不升级——它编造假按钮编号时自我感觉往往九成九自信！正确架构让便宜十四倍的极速小模型先行提案，由外部代码铁面核验参数结构、标号存在性、语法树与连续两帧死循环：七成八常规步秒过，二成二难例携诊断升旗舰模型，单单立省七成一！', '升级进入多步复杂排障深水区后保持旗舰模型磁滞粘性直至收敛，避免反复横跳打碎双边前缀缓存。', 's3-g18-cascade', '以模型外部确定性系统不变量驱动极速模型向旗舰模型级联升级，立省七成一成本并保持跨步缓存粘性。')
            ]
          }"""

EN_EPISODES = {
    "A39": {
        "titleEn": "Silicon Photonics CPO, Optical Circuit Switching (OCS) & 120 kW Liquid-Power Co-Design",
        "hookEn": "Eliminate 13.8 kW pluggable DSP power walls, O-E-O spine serialization, and 68.4 kW dI/dt busbar trips across 120 kW AI superpod racks",
        "leadEn": "At 224G PAM4 SerDes rates, 30 cm PCB copper traces lose 35 dB and force 24 W DSP retimers into every 1.6T pluggable module—burning 13.824 kW across 576 rack ports while 72 GPUs exiting an All-Reduce barrier pull +68.4 kW in 80 microseconds. Production superpods co-package silicon-photonic engines within 15 mm of the switch ASIC paired with cold-aisle hot-swappable ELSFP lasers (saving 10.08 kW/rack), steer core topologies via zero-O-E-O MEMS Optical Circuit Switches in 12 ms, and stabilize 122.4 kW racks via 54V supercapacitor shelves and 134.5 L/min dew-point-guarded cold plates.",
        "questionEn": "System Design Check: Why do 576 ports of 1.6T pluggable optics burn nearly 14 kW per rack while 72 GPUs risk tripping 54V power shelves right after an NCCL barrier—and how do CPO, OCS, and liquid-power co-design solve both?",
        "answerEn": "Long 30 cm PCB traces at 56 GHz Nyquist attenuate signals by ~35 dB, requiring 24 W DSP retimers inside every pluggable OSFP module; placing CPO silicon modulators <15 mm from the ASIC eliminates module DSPs (6.5 W/port, saving 10.08 kW/rack) while external ELSFP cages keep InP CW lasers cool and field-replaceable. Meanwhile, 72 GPUs jumping simultaneously from 250 W idle to 1,200 W GEMM draw +68.4 kW in <80 us—faster than AC-DC rectifier loops—so power shelves combine 54V busbars with supercapacitor/BBU peak shaving alongside 134.5 L/min cold-plate cooling tracked >= 3 C above room dew point.",
        "stepsEn": [
            {
                "kickerEn": "STAGE 01 · Quantifies 35 dB copper insertion loss at 224G PAM4 and the 13.824 kW 576-port pluggable DSP thermal wall",
                "labelEn": "01 · 224G SerDes Copper Loss & 24 W Pluggable DSP Wall",
                "captionEn": "Trace why 1.6T pluggable transceivers consume 24 W per port and trigger thermal link flaps across high-radix 1U switch faceplates.",
                "clausesEn": [
                    "At 224G PAM4 (56 GHz Nyquist), 30 cm PCB traces lose 35 dB, forcing 24 W DSP retimers that burn 13.824 kW per 576-port rack.",
                    "Packing 64 hot 24 W OSFP modules onto a narrow 1U bezel creates >70 C thermal islands that drift laser wavelengths and flap links.",
                    "Co-packaging optics right next to the switch silicon becomes mandatory to break both power and faceplate cooling limits."
                ]
            },
            {
                "kickerEn": "STAGE 02 · Cuts 576-port optical power 3.69x (13.82 kW -> 3.74 kW) while keeping CW lasers hot-swappable via ELSFP",
                "labelEn": "02 · Substrate-Edge CPO & ELSFP External Laser Decoupling",
                "captionEn": "Place silicon-photonic modulators <15 mm from the ASIC to drop port power to 6.5 W while isolating fragile InP lasers on the cool front panel.",
                "clausesEn": [
                    "CPO mounts silicon modulators within 15 mm of the switch ASIC (<6 dB loss), eliminating module DSPs and saving 10.08 kW per rack.",
                    "Heat-sensitive InP CW lasers move into cool front-panel blind-mate ELSFP cages connected via polarization-maintaining fiber.",
                    "Operators swap a degraded laser in 30 seconds without ever risking or scrapping a $30,000 co-packaged switch ASIC."
                ]
            },
            {
                "kickerEn": "STAGE 03 · Steers WDM/1.6T beams with ~0 W per-bit O-E-O overhead and bypasses failed racks in 12.0 ms",
                "labelEn": "03 · MEMS Optical Circuit Switching (OCS) Dynamic Topologies",
                "captionEn": "Replace power-hungry electrical O-E-O Spine layers with rate-agnostic 2D MEMS mirror matrices for live 12 ms topology shaping.",
                "clausesEn": [
                    "MEMS OCS mirrors reflect photons directly fiber-to-fiber in free space with zero O-E-O packet deserialization or transceiver duplication.",
                    "The optical core stays bit-rate transparent across 400G, 800G, and 1.6T upgrades while drawing under 150 W per chassis.",
                    "Fabric controllers dynamically shape job-specific 3D Torus rings and route around dead racks or degraded Pre-FEC fibers in 12.0 ms."
                ]
            },
            {
                "kickerEn": "STAGE 04 · Shaves 68.4 kW 80-us GPU bursts via 54V supercaps and removes 107.7 kW via 134.5 L/min cold plates",
                "labelEn": "04 · 54V Supercap Peak Shaving & Cold-Plate Dew-Point Loop",
                "captionEn": "Stabilize 122.4 kW racks against synchronous dI/dt voltage collapse and busbar condensation with top-mounted power and CDU valve locks.",
                "clausesEn": [
                    "54V DC busbars cut copper I^2R losses 20x while shelf supercapacitors absorb the +68.4 kW 80-us post-AllReduce current step.",
                    "Single-phase cold plates circulate 134.5 L/min at dT = 11.5 C (88% capture, PUE ~1.09) while tracking T_supply >= T_dew + 3.0 C.",
                    "Top-mounted power shelves, dripless blind-mate UQDs, and eFuse leak ropes eliminate liquid-on-busbar short-circuit hazards."
                ]
            }
        ]
    },
    "A40": {
        "titleEn": "Multi-Head Latent Attention (MLA), DualPipe Overlap & Disaggregated RDMA KV Pools",
        "hookEn": "Compress 64K KV caches 56.89x (240 GiB -> 4.22 GiB) via Matrix Absorption, halve MoE pipeline bubbles, and slash 64K TTFT 15.55x over RDMA",
        "leadEn": "Long-context decoding hits a brutal HBM capacity and bandwidth wall: a single 64K session across 60 layers of 128-head BF16 MHA consumes 240.0 GiB (and takes 5.33 s to ship over 400G RDMA). Multi-Head Latent Attention (MLA) compresses all 128 KV heads into a 512-dim latent vector plus a 64-dim Decoupled RoPE key (4.22 GiB, 56.89x smaller than MHA and 3.56x smaller than GQA-8) using Matrix Absorption for expansion-free Decode—pairing with DualPipe bidirectional MoE overlap in training and 310 ms zero-copy RDMA DRAM KV pools in serving.",
        "questionEn": "System Design Check: How does MLA compress KV cache 3.56x beyond GQA-8 without sacrificing 128-head expressivity, why is Decoupled RoPE required, and why does 4.22 GiB unlock cross-node RDMA KV memory pools?",
        "answerEn": "Instead of forcing 16 Query heads to share identical K/V tensors (GQA-8), MLA projects hidden states into a 512-dim shared latent vector c_KV and absorbs the up-projection W_UK^T directly into W_Q (and W_UV into W_O) during 1-token Decode so full K/V tensors never materialize in HBM. Because relative RoPE rotation R_{t-j} does not commute with W_UK, MLA splits off a thin 64-dim shared Decoupled RoPE key (576 values total = 4.22 GiB at 64K). Shrinking 64K state from 240 GiB to 4.22 GiB cuts 400G RDMA transfer time from 5.33 s down to 93 ms (47 ms in FP8), turning 4,820 ms prefill recomputes into 310 ms remote DRAM pulls.",
        "stepsEn": [
            {
                "kickerEn": "STAGE 01 · Exposes the 240.0 GiB/session 64K MHA wall and the recall degradation of aggressive GQA head truncation",
                "labelEn": "01 · Long-Context HBM Capacity & Bandwidth Bottlenecks",
                "captionEn": "Compare 60-layer 64K KV memory across 128-head MHA (240 GiB), GQA-8 (15 GiB), and low-rank latent compression (4.22 GiB).",
                "clausesEn": [
                    "Autoregressive Decode streams the entire historical KV cache from HBM on every generated token, locking throughput to memory bandwidth.",
                    "At 60 layers and 128 heads (d=128 BF16), one 64K session demands 240.0 GiB under MHA, while GQA-8 sacrifices per-head subspace diversity.",
                    "Breaking the wall requires compressing KV storage in a low-rank latent space while preserving all 128 distinct attention heads."
                ]
            },
            {
                "kickerEn": "STAGE 02 · Compresses per-token KV state 56.89x (32,768 -> 576 elements) via Matrix Absorption and 64-dim Decoupled RoPE",
                "labelEn": "02 · MLA Matrix Absorption & Decoupled RoPE Identity",
                "captionEn": "Fold W_UK into W_Q and W_UV into W_O for expansion-free Decode while isolating rotary position embeddings on a 64-dim branch.",
                "clausesEn": [
                    "MLA caches a 512-dim latent vector c_KV and absorbs W_UK^T into W_Q during Decode so historical latent vectors never expand in HBM.",
                    "Because position-dependent RoPE rotation R_{t-j} blocks associativity, a shared 64-dim Decoupled RoPE key carries relative position cleanly.",
                    "Engines switch dual-mode kernels automatically: explicit up-projection with FlashAttention-3 in Prefill, matrix-absorbed MQA in Decode."
                ]
            },
            {
                "kickerEn": "STAGE 03 · Halves P=8, M=32 pipeline bubble (17.95% -> 8.57%) while hiding cross-node MoE All-to-All inside MLP GEMMs",
                "labelEn": "03 · DualPipe Bidirectional MoE Overlap Schedule",
                "captionEn": "Feed symmetric micro-batch streams from both pipeline ends to fill startup/drain voids and overlap RDMA collectives with Tensor Cores.",
                "clausesEn": [
                    "Unidirectional 1F1B pipelines lose 17.95% to startup/drain bubbles at P=8, M=32 while MoE Dispatch/Combine All-to-All stalls compute.",
                    "DualPipe mirrors endpoint layer weights and injects micro-batches from Stage 0 and Stage P-1 simultaneously, slashing bubbles to 8.57%.",
                    "Paired bidirectional cells interleave Direction-A's cross-node All-to-All on dedicated warps inside Direction-B's dense MLP GEMM window."
                ]
            },
            {
                "kickerEn": "STAGE 04 · Transfers 64K MLA caches in <100 ms over 400G RDMA, cutting multi-turn TTFT 15.55x (4,820 ms -> 310 ms)",
                "labelEn": "04 · Global RDMA DRAM/NVMe KV Pool & Congestion Fallback",
                "captionEn": "Pool cluster-wide host DDR5 and NVMe via GPUDirect RDMA prefix blocks with hot-block replication and weight-SHA cache salting.",
                "clausesEn": [
                    "Shrinking 64K KV state from 240 GiB to 4.22 GiB drops 400G RDMA transfer from 5.33 s to 93 ms (47 ms in FP8), unlocking PD disaggregation.",
                    "Workers pull prefix-hashed KV blocks zero-copy from remote host DRAM in 310 ms instead of burning 4,820 ms on GPU recomputation.",
                    "Salted weight-SHA keys, multi-rack hot-block replication, and bandwidth-aware recompute fallback prevent cross-version leaks and NIC incast."
                ]
            }
        ]
    },
    "C42": {
        "titleEn": "Programmable Kernel Scheduling (sched_ext) & HugePage Memory Architecture",
        "hookEn": "Expand STLB reach 512x, eliminate 42 ms THP compaction spikes (233.3x calmer), and accelerate multi-chiplet LLC wakeup dispatch 7.75x via BPF",
        "leadEn": "Large-memory servers suffer two silent Linux kernel taxes: 128 GiB mapped in 4 KiB pages spans 33.55 million PTEs that thrash an 8 MiB STLB in 4-level page walks, while global Transparent HugePages (THP=always) triggers 42.0 ms synchronous Direct Memory Compaction stalls once RAM fragments. Pre-reserved 2 MiB/1 GiB HugeTLB pools paired with Linux 6.12+ sched_ext (scx) L3-aware BPF Dispatch Queues deliver 512x wider TLB coverage, 0.18 ms P999 stability, and 7.75x faster cache-local thread wakeups guarded by an automatic kernel EEVDF watchdog.",
        "questionEn": "System Design Check: Why does a 128 GiB vector/KV host burn 20% CPU with zero disk swap while suffering 42 ms P999 latency spikes—and how do HugeTLB + madvise and Linux sched_ext fix both safely?",
        "answerEn": "With 4 KiB pages, a 2,048-entry STLB covers only 8.0 MiB, so random accesses across 128 GiB miss the TLB >99.9% of the time and stall on 4-level hardware page walks (24 reads under KVM EPT); meanwhile, THP=always blocks foreground threads to defragment and relocate scattered 4 KiB pages once host RAM fragments. Pre-reserving boot-time 2 MiB/1 GiB hugetlbfs pools expands STLB reach 512x+ and drops P999 stalls 233.3x to 0.18 ms, while a hot-loaded sched_ext BPF scheduler keeps waking threads inside per-LLC L3 cache chiplets (2.4 us vs 18.6 us) with a 30-second kernel watchdog guaranteeing zero-reboot fallback to EEVDF.",
        "stepsEn": [
            {
                "kickerEn": "STAGE 01 · Explains why 33.55 million 4 KiB pages overwhelm an 8.0 MiB STLB reach and burn 15-25% CPU in 4-level walks",
                "labelEn": "01 · 33.5M PTEs & the 4-Level Hardware Page-Walk Tax",
                "captionEn": "Measure the gap between 8.0 MiB 4 KiB STLB coverage and 128 GiB pointer-chasing arenas across bare-metal and 2D virtualized EPT.",
                "clausesEn": [
                    "Mapping 128 GiB in 4 KiB pages requires 33,554,432 PTEs while a 2,048-entry STLB covers only 8.0 MiB of hot virtual address space.",
                    "Random pointer chasing misses the STLB >99.9% of the time, triggering 4 serial RAM page-table reads (24 reads under virtualized 2D EPT).",
                    "Up to 25% of core execution cycles vanish inside the hardware Page-Table Walker without a single byte of disk swap occurring."
                ]
            },
            {
                "kickerEn": "STAGE 02 · Diagnoses 42.0 ms P999 latency spikes caused by foreground Direct Memory Compaction under THP=always",
                "labelEn": "02 · Fragmented RAM & the THP=always Compaction Trap",
                "captionEn": "Uncover how global Transparent HugePages freezes foreground request threads to migrate 4 KiB pages and broadcast TLB shootdowns.",
                "clausesEn": [
                    "After weeks of uptime, file page cache and network sk_buffs fragment host physical memory into non-contiguous 4 KiB holes.",
                    "Under THP=always, a page fault synchronously invokes Direct Compaction inside the request thread, locking pages and firing all-core TLB IPIs.",
                    "P999 tail latency spikes from 0.18 ms to 42.0 ms; general heaps must switch to THP=madvise with non-blocking 4 KiB fallback."
                ]
            },
            {
                "kickerEn": "STAGE 03 · Expands STLB reach 512.0x (8 MiB -> 4,096 MiB) and drops P999 allocation tails 233.3x to 0.18 ms",
                "labelEn": "03 · Pre-Reserved 2 MiB / 1 GiB HugeTLB & HVO Savings",
                "captionEn": "Short-circuit translation at PMD (2 MiB) or PUD (1 GiB) levels while sizing NUMA-symmetric pools strictly to container limits.",
                "clausesEn": [
                    "2 MiB PMD huge pages expand 2,048-entry STLB reach 512x to 4 GiB, while 1 GiB PUD pages map all 128 GiB in just 128 pinned entries.",
                    "Pinned hugetlbfs pools bypass kswapd scans, reclaim ~2 GiB of struct page metadata via HVO, and calm P999 tails 233.3x to 0.18 ms.",
                    "Allocate huge pages symmetrically per NUMA node and match exact Pod hugepages-2Mi requests to prevent stranded-RAM host OOMs."
                ]
            },
            {
                "kickerEn": "STAGE 04 · Cuts wakeup migration cost 7.75x (18.6 us -> 2.4 us) via BPF per-LLC DSQs with 30s EEVDF watchdog safety",
                "labelEn": "04 · Linux 6.12+ sched_ext Per-LLC Dispatch & Watchdog",
                "captionEn": "Hot-load verified eBPF struct_ops schedulers to pin interactive threads inside warm L3 chiplets without risking host lockups.",
                "clausesEn": [
                    "Linux 6.12+ sched_ext lets teams hot-load custom eBPF CPU schedulers in milliseconds without recompiling kernels or rebooting hosts.",
                    "Scoping Dispatch Queues (DSQs) per physical L3 cache chiplet keeps RPC/inference threads cache-warm (2.4 us vs 18.6 us cross-CCD).",
                    "Reserved control-plane bandwidth protects kubelet/BGP/SSH, while scx_watchdog atomically reverts to mainline EEVDF if any task starves."
                ]
            }
        ]
    },
    "C43": {
        "titleEn": "Disaggregated Serverless Databases: WAL-is-the-Database, Pageserver & Instant Branching",
        "hookEn": "Cut write network traffic 64.0x via Paxos WAL Safekeepers and fork 2.4 TiB production databases into 50 CI/Agent branches in 14 ms (-97.99% storage)",
        "leadEn": "Monolithic Postgres on cloud block storage writes 8,192-byte Full-Page Writes and dirty-page checkpoint flushes across the network for every 128-byte row edit while taking hours to clone terabyte test databases. Disaggregated Aurora/Neon-class engines strip checkpointing out of stateless compute, commit pure 128 B redo WAL records to a 3-AZ Safekeeper quorum (64.0x write reduction), and materialize GetPage@LSN reads from immutable S3-backed Pageserver Image/Delta layers—unlocking scale-to-zero compute and 14 ms zero-copy database branching.",
        "questionEn": "System Design Check: How can a stateless Postgres compute node safely discard dirty buffer pages without writing them to disk, and how does a Pageserver fork a 2.4 TiB database into 50 writable sandboxes in 14 ms?",
        "answerEn": "Under 'The Log is the Database,' compute nodes eliminate dirty-page checkpointing and Full-Page Writes: once a 128 B redo WAL record is committed across a 3-AZ Paxos/Raft Safekeeper quorum, compute simply drops evicted dirty pages from RAM because any later miss calls GetPage@LSN against the Pageserver. Because the Pageserver stores immutable 2D (Key x LSN) Image and Delta layers in S3 rather than overwriting blocks in place, creating a writable branch writes only a child timeline pointer (ancestor_lsn) in 14 ms—sharing parent history read-only while isolating child deltas to save 97.99% storage across 50 branches.",
        "stepsEn": [
            {
                "kickerEn": "STAGE 01 · Unpacks the 64x+ network write amplification of 8 KiB Full-Page Writes and dirty-page flushes on cloud volumes",
                "labelEn": "01 · Monolithic Dirty-Page Flushes & Full-Clone Rigidity",
                "captionEn": "Trace why coupling shared-nothing buffer checkpoints to replicated block volumes inflates I/O and prevents instant terabyte sandboxes.",
                "clausesEn": [
                    "Updating a 128-byte row in vanilla Postgres triggers 8,192-byte torn-page Full-Page Writes plus 8,192-byte background checkpoint flushes.",
                    "Underlying cloud block volumes replicate every 8 KiB block write 3x across storage nodes while locking compute and storage billing together.",
                    "Physically cloning a 2.4 TiB database for 50 CI or coding-agent sandboxes takes hours and consumes 122.4 TiB of duplicate storage."
                ]
            },
            {
                "kickerEn": "STAGE 02 · Compresses cross-network write payloads 64.0x (8,192 B -> 128 B) via stateless compute and 3-AZ Safekeepers",
                "labelEn": "02 · Log-is-the-Database & Paxos Safekeeper Quorums",
                "captionEn": "Excise dirty-page flushing from compute and commit compact 128 B redo records across fast NVMe consensus nodes.",
                "clausesEn": [
                    "Stateless compute nodes remove background checkpointers and FPW, dropping committed dirty pages cleanly on RAM eviction with zero writeback.",
                    "Transactions stream compact 128 B redo WAL records to a 3-AZ Paxos/Raft Safekeeper quorum, cutting write network traffic 64.0x.",
                    "Safekeepers stream committed WAL tails to Pageservers and truncate local NVMe segments once immutable S3 archival is confirmed."
                ]
            },
            {
                "kickerEn": "STAGE 03 · Reconstructs exact historical or head 8 KiB pages in sub-milliseconds via 2D Image and Delta layers",
                "labelEn": "03 · Multi-Version Pageserver & GetPage@LSN Materialization",
                "captionEn": "Index baseline Image snapshots and incremental WAL Delta slices across S3 while shielding hot reads with host-NVMe LFC caches.",
                "clausesEn": [
                    "Cache misses issue GetPage@LSN(Rel, Block, LSN) RPCs to the Pageserver, which indexes 2D (Key-Range x LSN-Range) immutable layers.",
                    "The Pageserver loads the nearest Image Layer baseline block and replays a handful of Delta Layer redo records in microseconds.",
                    "Host-local NVMe Local File Caches (LFC) and working-set prefetch manifests keep scale-to-zero wakeups fast and jitter-free."
                ]
            },
            {
                "kickerEn": "STAGE 04 · Forks 2.4 TiB in 14.0 ms and shrinks 50-branch storage from 122,400 GiB to 2,448 GiB (97.99% saved)",
                "labelEn": "04 · 14 ms Copy-on-Write LSN Branching & GC Horizon Guards",
                "captionEn": "Spawn isolated writable timelines via ancestor_lsn pointers while enforcing branch TTLs, L0 backpressure, and proxy pooling.",
                "clausesEn": [
                    "Forking a 2.4 TiB database records only (ancestor_timeline_id, ancestor_lsn) in 14 ms—saving 97.99% storage across 50 CI/Agent branches.",
                    "Idle compute microVMs scale to zero after 5 quiet minutes, fronted by stateless transaction poolers to absorb 2,000-connection bursts.",
                    "Enforce 24-72h TTLs on ephemeral branches so pinned ancestor_lsn pointers never stall parent GC horizons, plus L0 write backpressure."
                ]
            }
        ]
    },
    "C44": {
        "titleEn": "Sidecarless Cilium eBPF Service Mesh, Maglev Rings & Shuffle-Sharding Cells",
        "hookEn": "Accelerate 20k-Service routing 40.0x (0.95 us), reclaim 85%+ sidecar RAM, and shrink poison-pill blast radius 39,711x via C(64,4) Shuffle Sharding",
        "leadEn": "At 20,000 Kubernetes Services and 100,000 Pods, linear iptables chains burn 38.0 us per flow while per-Pod Envoy sidecars consume ~8 TiB of cluster DRAM—and even a 3-AZ cluster suffers 100% shared-fate collapse when retrying poison-pill requests cascade across zones. Production platforms rewrite VIPs at connect() syscall entry via Cilium eBPF Socket-LB (0.95 us, 40x faster) with XDP Maglev prime rings (M=65,537) and kernel WireGuard L4 mTLS, sealed inside Cell-Based Architecture with C(64,4) = 635,376 virtual Shuffle Shards.",
        "questionEn": "System Design Check: Why do kube-proxy iptables and per-Pod sidecars hit a wall at 20k Services / 100k Pods, and why does a 3-AZ cluster still need sealed Cells and C(64,4) Shuffle Sharding?",
        "answerEn": "iptables scans O(N) netfilter rules linearly (38 us) and locks full-table restores on every Pod churn while 100k sidecars waste ~8 TiB RAM and 4 loopback hops; Cilium Socket-LB rewrites VIPs inside sockaddr_in at connect() in O(1) (0.95 us, 40x faster), steers edge flows via M=65,537 XDP Maglev (>98.9% flow stability), and moves L4 mTLS to kernel WireGuard. Meanwhile, 3-AZ setups still share global control planes and worker pools—so a poison-pill request retrying on timeout crashes all 3 AZs unless sealed into Cells and Shuffle-Sharded across C(64,4) = 635,376 virtual 4-node subsets (39,711x smaller blast radius).",
        "stepsEn": [
            {
                "kickerEn": "STAGE 01 · Quantifies the 38.0 us O(N) lookup penalty at 20,000 Services and the 8 TiB RAM tax of 100,000 per-Pod sidecars",
                "labelEn": "01 · Linear iptables Chains & Per-Pod Sidecar Overhead",
                "captionEn": "Diagnose full-table iptables-restore lock contention and the 4-loopback latency tax of injecting L7 proxies into every Pod.",
                "clausesEn": [
                    "At 20,000 Services, linear netfilter chains add 38.0 us per connection while iptables-restore serializes multi-second full-table locks.",
                    "Injecting an Envoy sidecar into 100,000 Pods burns 6-10 TiB of idle RAM and forces 4 loopback TCP traversals on every RPC.",
                    "Ninety percent of east-west traffic needs only L4 identity and encryption—not a dedicated per-Pod HTTP parser."
                ]
            },
            {
                "kickerEn": "STAGE 02 · Cuts VIP routing 40.0x to 0.95 us at connect() entry while keeping >98.9% edge streams intact via M=65,537 Maglev",
                "labelEn": "02 · eBPF Socket-LB Syscall Rewrite & XDP Maglev Rings",
                "captionEn": "Translate ClusterIPs before SYN allocation for native Pod-to-Pod TCP and steer north-south Anycast traffic at XDP wire speed.",
                "clausesEn": [
                    "Cilium cgroup/connect4 rewrites Service VIPs inside sockaddr_in in O(1) (0.95 us, 40x faster), eliminating per-packet DNAT and conntrack.",
                    "Edge XDP gateways index a prime M=65,537 Maglev permutation table with DSR, keeping >98.9% of gRPC/SSE streams unbroken during rollouts.",
                    "Enabling bpf_sock_destroy cleanly severs sticky connected UDP/HTTP2 sockets the instant a backend Pod terminates."
                ]
            },
            {
                "kickerEn": "STAGE 03 · Reclaims >85% of service-mesh RAM/CPU by moving SPIFFE mTLS into kernel WireGuard with on-demand L7 Waypoints",
                "labelEn": "03 · Sidecarless Split Mesh: Kernel L4 + Shared L7 Proxies",
                "captionEn": "Enforce zero-container L4 encryption and eBPF identity policy in the host kernel while instantiating L7 proxies strictly where needed.",
                "clausesEn": [
                    "Host-kernel WireGuard and numeric SPIFFE security identities deliver transparent line-rate mTLS with zero sidecar containers per Pod.",
                    "Shared node- or namespace-level L7 Waypoint proxies activate strictly for endpoints needing HTTP path routing or token-rate limits.",
                    "Operators monitor cilium_bpf_map_pressure > 0.75 and size bpf-ct-global-tcp-max to prevent conntrack hash eviction under burst churn."
                ]
            },
            {
                "kickerEn": "STAGE 04 · Creates C(64,4) = 635,376 virtual cells to slash poison-pill tenant overlap from 6.25% to 0.000157% (39,711x gain)",
                "labelEn": "04 · Sealed Cells & Combinatorial C(64,4) Shuffle Sharding",
                "captionEn": "Stop cross-AZ poison-pill cascades via stateless Thin Cell Routers, wave rollouts, and 4-of-64 virtual shards with 10% retry budgets.",
                "clausesEn": [
                    "Sealed Cells isolate control planes across wave rollouts (1 -> 3 -> fleet) behind a 100% stateless in-memory Thin Cell Router.",
                    "Assigning each tenant 4 pseudo-random workers out of 64 yields C(64,4) = 635,376 virtual cells—a 39,711x isolation gain at zero extra servers!",
                    "Health-checked client failover with a strict <=10% Retry Budget routes around 1-3 poisoned overlap nodes without retry amplification."
                ]
            }
        ]
    },
    "G18": {
        "titleEn": "Multimodal Computer-Use Grounding, 180 ms UI Quiescence & Verifier Model Cascades",
        "hookEn": "Cut 4K GUI vision tokens 3.21x via Set-of-Mark grounding, eliminate async modal misclicks, and save 71.0% cost via Verifier-Guided Flash->Pro Cascades",
        "leadEn": "Feeding raw 4K screenshots into a frontier vision model on every GUI turn burns 64,800 vision tokens per 18-step ticket, suffers 14.8% HiDPI drift and mid-animation misclicks, and costs $0.378/task on an all-Pro loop. Production Computer-Use harnesses overlay Accessibility-Tree Set-of-Mark [#N] badges inside a 2-frame sliding window (20,160 tokens, <1.8% misclicks), enforce a 180 ms UI Quiescence Barrier plus Pre-Dispatch Hit-Test, record CAS frames for step-K counterfactual replay, and gate a fast Flash draft model ($0.35/1M) with external deterministic verifiers—escalating only 22% of steps to Frontier Pro ($5.00/1M) to save 71.0% ($0.10962/task).",
        "questionEn": "System Design Check: How do you eliminate HiDPI misclicks and 4K vision-token bloat in a browser/desktop Computer-Use agent, and why must a Flash->Pro Model Cascade rely on external deterministic verifiers rather than the small model's own confidence score?",
        "answerEn": "Overlaying numbered Set-of-Mark [#1..#N] bounding boxes from the live Accessibility/DOM tree (paired with [0, 1000] canvas coordinates and a 2-frame sliding window) converts fragile pixel regression into discrete symbol selection while cutting vision tokens 3.21x, and a 180 ms UI Quiescence Barrier + Pre-Dispatch Hit-Test blocks mid-animation or popup-hijack clicks. In model cascading, small models frequently exhibit >99% token logprob confidence when hallucinating invalid mark IDs; gating Flash drafts on external deterministic invariants (JSON Schema, active mark_id set, AST syntax, and 2-frame pHash loop checks) safely resolves 78% of turns on Flash and escalates 22% to Pro—cutting task cost 71.0% while retaining >99.2% accuracy.",
        "stepsEn": [
            {
                "kickerEn": "STAGE 01 · Quantifies 64,800-token 4K vision bloat across 18 turns and 14.8% HiDPI dense-toolbar coordinate drift",
                "labelEn": "01 · Raw 4K Pixel Bloat & HiDPI Coordinate Drift Walls",
                "captionEn": "Expose why stacking full-resolution screenshots inflates multi-turn TTFT while fractional CSS/Retina scaling causes adjacent-button misclicks.",
                "clausesEn": [
                    "Stacking raw 3840x2160 screenshots at 3,600 tokens/turn burns 64,800 vision tokens over an 18-step ticket and crowds out reasoning state.",
                    "Fractional Retina/CSS scaling turns a 1.2% pixel regression offset across 18-pixel toolbar icons into a 14.8% misclick rate.",
                    "Dumping raw 40,000-token HTML DOMs blinds the agent to Canvas charts and native windows—requiring dual-modal visual-structural fusion."
                ]
            },
            {
                "kickerEn": "STAGE 02 · Compresses 18-turn vision tokens 3.21x (64,800 -> 20,160) and drops misclick rates below 1.8%",
                "labelEn": "02 · Set-of-Mark (SoM) Grounding & 2-Frame Sliding Windows",
                "captionEn": "Fuse Accessibility-Tree [#N] tags with [0, 1000] normalized coordinates while capping dense grids at Top-60 badges plus crop-and-zoom.",
                "clausesEn": [
                    "The harness overlays high-contrast [#1..#N] badges onto visible interactive DOM controls and normalizes canvas coordinates to [0, 1000].",
                    "Keeping annotated images only for the latest 2 frames (compacting older frames into text DOM diffs) slashes vision tokens 3.21x to 20,160.",
                    "Capping overlays at Top-60 outer controls with crop-and-zoom and keyboard navigation prevents badge self-occlusion on dense spreadsheets."
                ]
            },
            {
                "kickerEn": "STAGE 03 · Blocks mid-animation races via 180 ms quiescence + pre-click hit-testing and logs CAS frames for step-K replay",
                "labelEn": "03 · 180 ms UI Quiescence, Hit-Tests & Time-Travel Replay",
                "captionEn": "Wait for XHR/DOM/framehash stability before capture, re-verify top hit targets before injection, and record hermetic CAS flight logs.",
                "clausesEn": [
                    "An adaptive barrier waits until pending XHRs, DOM mutations, and perceptual framehash deltas stay quiescent for 180 ms before snapping SoM.",
                    "Pre-Dispatch Hit-Testing aborts clicks if an async modal hijacked target (x, y), while irreversible verbs (Pay/Delete) hit a hard commit gate.",
                    "Logging CAS-hashed frames and tool receipts out-of-band enables bit-exact offline replay and 10-second step-K counterfactual debugging."
                ]
            },
            {
                "kickerEn": "STAGE 04 · Resolves 78% of steps on verified Flash ($0.35/1M) and escalates 22% to Pro ($5/1M), cutting task cost 71.0%",
                "labelEn": "04 · External Verifier-Guided Flash->Pro Model Cascade",
                "captionEn": "Reject subjective small-model logprob gating in favor of Schema/Mark/AST/Loop invariants with Pro prefix-cache hysteresis.",
                "clausesEn": [
                    "Never trust small-model logprob self-confidence—hallucinated mark IDs routinely spike above 99% token probability!",
                    "Flash ($0.35/1M) drafts actions gated by external Schema, active-mark, AST, and 2-turn loop verifiers: 78% pass, 22% escalate to Pro ($5/1M).",
                    "Per-task cost drops 71.0% ($0.37800 -> $0.10962) while hysteresis stickiness keeps multi-step Pro debugging warm on 0.1x prefix caches."
                ]
            }
        ]
    }
}

PLAYER_STAGES_INSERT = """      's3-a39-dspwall': ['两百二十四吉铜线三十五分贝插损墙：五百七十六只模块狂烧十四千瓦', [['三十厘米主板线眼图闭合 ❌', '五十六吉赫高频趋肤损耗三十五分贝', '逼迫每只模块硬塞二十四瓦重定时芯片', C.danger], ['五百七十六口狂吞十四千瓦 ⚠️', '光模块耗电直逼中心交换主芯片本身', '一厘米窄面板超七十度频发链路闪断', C.terracotta], ['亟需芯片边缘光电共封装 ✅', '把光电转换从面板搬进主芯片同基板', '连根铲除长铜线重定时功耗与热岛', C.sage]], '隔着三十米嘈杂走廊喊话全靠大喇叭费电，把微型麦克风直接贴到嘴边才能省掉扩音器'],
      's3-a39-cpo': ['共封装硅光立省十点零八千瓦，前面板外置盲插激光源巧妙解耦热寿命', [['硅光调制器贴芯十五毫米内', '同封装基板极短距插损压进六分贝', '淘汰模块重定时单口功耗砍至六点五瓦', C.sky], ['早期内置激光器怕热死穴 ⚠️', '主芯片九十度高温加速磷化铟激光老化', '单颗激光烧毁岂能报废整块天价交换芯', C.danger], ['外置盲插激光源完美破局 ✅', '连续波激光器留前面板冷风道随坏随换', '保偏光纤供光兼得三点七倍能效与易维护', C.sage]], '娇贵怕热的发光灯泡留在机箱冷风口三十秒热插拔，耐高温的硅光调制器贴紧芯片省电七成'],
      's3-a39-ocs': ['微机电全光电路交换机：零光电转换比特功耗，十二毫秒动态绕开故障柜', [['传统电核心双倍模块重税 ❌', '每跳光转电查表再转光吃空电力预算', '速率从四百吉升一点六太必须整层重买', C.danger], ['二维微反射镜自由空间折射', '整机不足百五十瓦转发期零光电转换', '对四百吉至三点二太波分速率完全透明', C.lavender], ['十二毫秒塑形环网与绕障 ✅', '按训练作业通信图动态拼装直连光环路', '抓获误码退化前兆在步间隙无感切备纤', C.sage]], '在走廊交叉口摆一排可旋转潜望镜让光束直接拐弯，既零转换耗电又一辈子不用随网速换镜子'],
      's3-a39-powercool': ['五十四伏母排超级电容削平六十八千瓦脉冲，温水冷板严守露点加三度红线', [['七十二卡八十微秒齐跳冲击 ❌', '通信栅栏一完瞬间拉起六十八点四千瓦', '无缓冲母排当场跌穿欠压保护整柜掉电', C.danger], ['高压母排配超级电容削峰', '五十四伏降二十倍焦耳热电容五微秒顶流', '配合显卡固件斜率控制平滑成梯形斜坡', C.sky], ['百三十四升冷板加露点联锁 ✅', '带走八成八热量并将电源架置顶防淋电', '供液严守高于露点三度杜绝冷凝水短路', C.sage]], '水塔顶住七十二把高压水枪同时扣扳机的瞬间抽水，顶置电源加温水防结露守住百千瓦机房安全'],
      's3-a40-kvwall': ['六万四千长文解码显存双高墙：传统多头缓存单会话独占两百四十吉显存', [['标准多头两百四十吉巨兽 ❌', '百二十八头每词元每层存三万两千元素', '单条六万四千长对话连整张卡都装不下', C.danger], ['分组查询砍头数伤细粒度 ⚠️', '硬逼十六个查询头共用同一组键值投影', '虽压到十五吉继续削减却损失长文召回', C.terracotta], ['走向低秩潜空间联合压缩 ✅', '不砍注意力头数而向激活低秩结构借空间', '兼得百二十八头丰富视角与极致小体积', C.sage]], '给一百二十八位评委每人印一套六万页厚全集太败家，共用一套浓缩全息母带才是破局正道'],
      's3-a40-mla': ['多头潜注意力矩阵吸收免展开绝技，六十四维解耦旋转编码守护位置精度', [['压入五百一十二维共享潜态', '结合乘法结合律将解压矩阵提前并入查询', '解码全程直读紧凑潜向量零历史展开开销', C.sky], ['相对位置旋转阻断矩阵吸收 ⚠️', '中间夹带动态旋转矩阵无法跨过去合并', '硬展开六万历史词元会让算力瞬间炸穿', C.danger], ['单列六十四维解耦旋转键 ✅', '全头共享轻量位置旁路加潜态仅五百七十六值', '压至四点二二吉斩获五十七倍无损级坍缩', C.sage]], '把解压滤镜提前磨进评委眼镜片里直接看浓缩母带，再配一条薄页码带，省地五十七倍且零解压'],
      's3-a40-dualpipe': ['混合专家训练双向对称流水线：空转气泡腰斩至百分之八点五并藏住跨机通信', [['单向流水气泡加通信双杀 ❌', '八级流水启停三角空洞白丢一成八算力', '每层两次跨机专家全重排让张量核干等', C.danger], ['首尾镜像挂载双向对冲喂流', '正反两股微批在中部交汇填平头尾空洞', '流水线理论气泡率立砍一半至百分之八点五', C.lavender], ['双微批交错百分百藏通信 ✅', '用乙方向密集矩阵乘掩盖甲方向网卡收发', '万卡混合专家集群有效算力逼近物理极限', C.sage]], '从山体东西两头同时往中间对向掘进隧道，不仅停工等待减半，运渣车还能趁隔壁放炮时错峰跑满'],
      's3-a40-kvpool': ['四点二二吉轻量潜缓存打通跨机记忆池：三百一十毫秒零拷贝直拉首字快十五倍', [['两百四十吉跨网搬运五秒死路 ❌', '四百吉网卡搬传统长缓存比原地重算还慢', '单机显存一驱逐多轮对话就被迫五秒重算', C.danger], ['轻量潜态九十三毫秒飞越网卡', '汇聚全机房空闲主机内存与闪存织成记忆池', '按前缀块哈希经单边远程内存零拷贝直拉', C.sky], ['首字压至三百毫秒加防堵流控 ✅', '六万四千长文首字提速十五点五倍零重算', '绑权重指纹防串味并配多副本扩散防打爆', C.sage]], '母带缩轻五十七倍后顺光纤借阅只要一眨眼，全机房闲置主机内存瞬间化作永不失忆的共享大脑'],
      's3-c42-tlbwall': ['三千三百万小页击穿八兆快表：四级页表串行查主存偷走两成处理器算力', [['百二十八吉切成三千万小页 ❌', '两千项二级快表只能覆盖区区八兆热区', '大图与缓存池随机跳指针九成九穿透快表', C.danger], ['每次未命中连翻四级页表 ⚠️', '硬件遍历器串行查四次主存拖垮指令吞吐', '虚拟化二维页表下更是恶化到二十四次访存', C.terracotta], ['剪短页表树扩大单页粒度 ✅', '向两兆与一吉硬件大页借五百倍覆盖半径', '把白烧在查地址簿上的两成算力夺回来', C.sage]], '手腕速查小抄只能记两千行，把三千万个小信箱合并成整层大套间才能一眼查到免翻厚黄页'],
      's3-c42-thptrap': ['揪出四十二毫秒神秘卡顿真凶：全局透明大页在碎片化后的前台同步搬家', [['久跑宿主机物理内存碎成渣 ⚠️', '页缓存与网络包把空闲内存切成零散小孔', '难找出一整块连续对齐的两兆空闲物理区', C.terracotta], ['请求热路径同步加锁搬家 ❌', '全局透明大页强行冻结用户线程腾挪几百页', '叠加全核快表冲刷中断炸出四十二毫秒尖峰', C.danger], ['切换按需建议加异步合并 ✅', '仅显式声明大数组启用大页且缺块即退小页', '彻底铲除在线低延迟服务的规整毛刺地雷', C.sage]], '早高峰送货千万别现场封路轰走五百户邻居腾大房，没现成整层就先住单间等半夜再慢慢归拢'],
      's3-c42-hugetlb': ['启动期预留两兆与一吉静态大页池：快表扩张五百倍，尾延迟稳守零点一八毫秒', [['页目录中间层直接短路终结', '两兆页覆盖四吉热区扩张五百一十二倍', '一吉巨页仅百二十八项装下百吉内存零穿透', C.sky], ['永不换出加省两吉页元数据', '免除后台页回收线程无效扫描数千万页表', '折叠冗余管理结构并消除网卡地址表抖动', C.lavender], ['精算配额加双路对称划拨 ✅', '尾延迟压至零点一八毫秒收敛两百三十三倍', '严控预留上限防普通容器借不到内存假死', C.sage]], '盖楼时按需划好专款专用的整层大平层并左右插槽对称分配，既快表全命中又不挤占公共走廊'],
      's3-c42-scx': ['热加载字节码可编程内核调度器：按末级缓存簇派发线程，看门狗兜底零变砖', [['多芯粒跨簇乱迁冲刷热缓存 ❌', '单插槽十几个独立缓存簇跨簇慢上三五倍', '通用均衡把刚唤醒线程挪去冷核耗时十八微秒', C.danger], ['动态热载末级缓存专属队列', '免重编内核毫秒级注入字节码接管派发策略', '在线线程锁在同簇热核流转压至二点四微秒', C.sky], ['三十秒内核看门狗铁壁兜底 ✅', '静态验证防崩溃加饥饿超时自动退回默认核', '保底守护进程带宽让万台生产灰度零风险', C.sage]], '给每栋办公楼派驻懂业务的专属调度员留住热手熟工，万一调度员打盹还有总控看门狗一秒接盘'],
      's3-c43-wafwall': ['单体数据库挂云盘的三重写入放大：改百字节小行却跨网狂刷八千字节脏页', [['防撕裂全页写撑爆日志流 ❌', '检查点后首改某页必写八千字节整页镜像', '有效变更仅百余字节却付几十倍日志重税', C.danger], ['后台刷脏页加云盘三副本 ⚠️', '每隔数分又把八千字节脏页跨网络刷回块盘', '克隆五十套两太字节测试库要等数小时烧百太', C.terracotta], ['亟需彻底剥离计算与存储 ✅', '让计算节点变纯粹无状态把日志当唯一真理', '同时斩断跨网写放大与笨重物理磁盘捆绑', C.sage]], '每次改账本上一个数字都把整页八千字复印三份寄走太荒唐，只发电报流水才能轻装如飞'],
      's3-c43-safekeeper': ['日志即数据库核心手术：计算层脏页直扔零写回，跨区守卫仲裁减负六十四倍', [['外科切除计算节点刷脏页', '淘汰已提交内存脏页时直接丢弃一字不写', '彻底告别检查点磁盘风暴与全页写日志税', C.sky], ['三可用区日志安全守卫仲裁', '仅发百二十八字节紧凑重做记录跑多数派共识', '跨网写入有效流量立竿见影狂砍六十四倍', C.terracotta], ['流式推下游归档即刻截断 ✅', '守卫节点本地高速闪存仅留极短活跃日志尾', '一旦下游上传对象存储落定立即回收空间', C.sage]], '前台只管把百字变更电报发给三位跨区公证员盖章存档，桌上的旧草稿纸满了直接扔进碎纸机'],
      's3-c43-pageserver': ['多版本页服务器按位点实时拼页：基线镜像叠增量算子直通廉价对象存储', [['按精确日志序列号远程要页', '缓存未命中发起带时间位点坐标的读页调用', '多租户共享存储池免除每副本独立养磁盘', C.sky], ['二维不可变基线加增量分层', '定位最近基线镜像快照微秒级重放增量算子', '海量历史冷切片异步沉入十一九可靠对象存储', C.lavender], ['宿主机本地文件页缓存护航 ✅', '本地高速闪存缓存热干净页十倍于内存池', '配合唤醒热清单预取彻底抚平远端读延迟', C.sage]], '云端时光机印刷厂按电报号存好底版和透明修改贴纸，谁要哪一秒的账页当场贴好微秒级寄回'],
      's3-c43-branching': ['十四毫秒零拷贝克隆两太字节生产库：五十套隔离沙箱省盘九成八且空闲缩零', [['建分支仅写一条祖先位点指针', '十四毫秒零数据搬运秒开隔离读写测试环境', '未改页穿透读父层新写追加子层省盘九成八', C.sky], ['夜间空闲五分钟自动缩容归零', '销毁无状态计算微虚机仅付几分钱冷对象费', '前置事务连接池挂起首包三百毫秒无感热唤醒', C.lavender], ['硬性过期时间与归并背压护栏 ✅', '临时分支绑三天自动清理防钉死父库垃圾回收', '导入过猛触发写侧微秒背压防长增量链读雪崩', C.sage]], '像代码建分支一样一秒拉五十套真实太字节生产仿真库给智能体随便折腾，测完即焚省钱省心'],
      's3-c44-iptwall': ['两万服务线性规则链死亡螺旋，十万边车代理白吞八太字节内存与四趟环回', [['每建新连硬扫上万条规则 ❌', '两万服务下线性防火墙链匹配耗三十八微秒', '扩缩一容器全量刷几十万条规则争锁卡数秒', C.danger], ['十万边车狂吞八太字节内存 ⚠️', '每容器塞独立代理空载吃掉八十兆昂贵主存', '一笔调用四穿环回协议栈平添数毫秒尾延迟', C.terracotta], ['下沉内核直通重构数据面 ✅', '在系统调用最源头消灭虚拟地址与冗余代理', '把数太字节内存与微秒延迟全数还给业务', C.sage]], '每次寄信都在高速收费站翻两万页黄页改地址太蠢，出门按下拨号键那一纳秒直接填真门牌才快'],
      's3-c44-socketlb': ['套接字系统调用源头零点九五微秒直译地址，驱动层大素数环扩容零断流', [['建连源头原地改写目标地址', '尚未构造握手包即查哈希表直填真实容器地址', '提速四十倍且后续整条连接零逐包地址转换', C.sky], ['普通取模扩容九成流式断连 ⚠️', '边缘网关增减一节点导致分母变化全网错投', '流式大模型与长连接瞬间遭遇重置风暴洗劫', C.danger], ['六万五千五百三十七素数环 ✅', '驱动层一次数组寻址加直回客户端线速分流', '后端滚动变更九成九长连接槽位稳如泰山', C.sage]], '源头改号免掉一路拆包贴条，大素数固定座位转盘让网关扩容时九成九老乘客不用起身换座'],
      's3-c44-sidecarless': ['无边车分层服务网格：四层身份加密下沉宿主机内核，七层代理按需节点共享', [['九成东西向仅需四层安全传输', '宿主机内核高速加密隧道配数字工作负载身份', '业务容器内零代理进程彻底砍掉八成五内存税', C.sky], ['七层复杂语义按需轻量共享', '仅需路径改写或词元限流接口才过共享网关', '告别十万空载七层解析器全天候陪跑烧钱', C.lavender], ['连接表水位监控与套接字清理 ✅', '预警内核预分配跟踪表压力防满溢静默丢包', '容器下线主动断开粘滞套接字助客户端秒重连', C.sage]], '撤掉每家客厅里白吃饭的私人保镖，改成整栋大楼内核级加密刷卡走廊加一楼共享礼宾台'],
      's3-c44-shuffle': ['密封单元化加六十四选四组合混洗分片：零机器增量斩获近四万倍毒丸隔离', [['三可用区挡不住毒丸传染病 ❌', '共享控制面或恶意毒丸请求超时自动跨区重试', '三十秒内挨个毒死三区全部节点全站百分百崩', C.danger], ['切分无共享密封容灾单元', '波次金丝雀逐单元推进锁死变更故障上限', '外置百分百无状态纯内存薄路由严禁查共享库', C.terracotta], ['六十三万五千种混洗四节点组 ✅', '每租户随机领四把钥匙完全碰撞仅百万分之一', '配一成重试预算不添一机获近四万倍隔离度', C.sage]], '六十四台机器变出六十三万种四钥匙组合，捣乱租户炸光自己四台也几乎撞不上任何一位无辜邻居'],
      's3-g18-pixelwall': ['原生四千像素截图操控双高墙：十八步狂吞六万词元，高分屏缩放点偏一成五', [['全尺寸截图堆叠刷爆窗口 ❌', '单帧三千六百词元十八步吃掉六万四千八百', '拖慢每步首字数秒且把关键历史挤出注意力', C.danger], ['高分屏缩放酿一成五误点祸 ⚠️', '逻辑像素与物理像素错位加相邻图标仅十余点', '毫厘坐标回归偏差直接把保存草稿点成删整表', C.terracotta], ['视觉与无障碍结构双剑合璧 ✅', '告别脆弱大海捞针猜像素与纯源码画布失明', '转向离散符号锚定加滑动视觉窗口轻装操控', C.sage]], '隔着十米拿激光笔盲指墙上芝麻大的开关十点九歪，走上前给每个开关贴上醒目数字牌就百发百中'],
      's3-g18-som': ['无障碍数字角标锚定配两帧滑窗：视觉词元立砍三倍，点击失误压进百分之一', [['可见控件叠加高对比数字牌', '把连续像素猜测降维成稳健的按编号离散点选', '无结构画布区统一映射千分比分辨率无关网格', C.sky], ['两帧带标滑窗淘汰陈旧大图', '仅留最近两步视觉画面旧帧坍缩为文本差异', '十八步视觉预算压至两万词元立省三点二倍', C.lavender], ['密集表格防自遮挡精细治理 ✅', '限流前六十显著外框半透明标防盖住单元格字', '配合局部高清放大切片与键盘快捷键秒速填表', C.sage]], '只给眼前可按的六十个开关贴半透明号码牌、翻过去的老照片浓缩成一句话日记，既看清又不臃肿'],
      's3-g18-quiescence': ['百八十毫秒界面静默屏障加落指前命中复核，内容寻址帧账本兑现时间旅行回放', [['动画半途抢点与弹窗顶替祸 ❌', '下拉框才滑一半或异步退款框突然盖住原坐标', '盲目点下去瞬间酿成不可挽回的生产误操作', C.danger], ['三路信号静默满百八十毫秒', '在途请求清零加结构与画面哈希平稳才准拍照', '点击前一微秒复核顶层节点身份失配即刻急停', C.sky], ['不可变帧账本时间旅行调错 ✅', '外部网页快照与纯编排代码分离按哈希全存证', '快进到第十六步反事实分叉十秒钟攻克死循环', C.sage]], '等电梯门彻底停稳看清里面没人顶替再迈腿，全程行车记录仪逐帧存证让隔天破案易如反掌'],
      's3-g18-cascade': ['外部确定性验证器引导大小模型级联：戳穿小模型盲目自信，单单立省七成一', [['盲信小模型自评概率必翻车 ❌', '小模型编造假按钮号时输出概率照样九成九高', '靠主观自信分把关会把错误一路放行到底', C.danger], ['铁面外部确定性不变量把关', '快模型白菜价先提案经参数标号语法树硬核验', '连续两帧画面哈希不动弹当场揪出原地死循环', C.terracotta], ['七成八直通二成二升旗舰省钱 ✅', '单任务账单从三毛八压至一毛一立省七成一', '高危提交直连旗舰并设磁滞粘性保热前缀缓存', C.sage]], '住院快医接八成常规单配铁面化验仪把关，疑难杂症无缝转主任专家并连诊到底，疗效满分省钱七成'],
"""

PLAYER_CMAP4_INSERT = """        's3-c41-': [['① 分层小世界图跳表寻路', '高速加街巷对数级近邻', C.sky], ['② 内存压缩指路+闪存大图', '省九成内存稳守五毫秒', C.lavender], ['③ 图内前置位图权限过滤', '借道跳板根除零召回惨剧', C.terracotta], ['④ 倒排字面+向量融合精排', '倒数排序双剑合璧 ✓', C.sage]],
        's3-a39-': [['① 破除1.6T面板DSP热墙', '30cm铜线损耗烧13.8kW', C.danger], ['② CPO贴芯+外置ELSFP', '单柜省10kW冷区热插拔', C.sky], ['③ MEMS全光交换零O-E-O', '12ms动态塑形无感绕障', C.lavender], ['④ 54V超级电容+冷板防露', '削68kW峰严守露点+3°C ✓', C.sage]],
        's3-a40-': [['① 破除64K两百四十吉墙', '告别砍头数伤细粒度召回', C.danger], ['② 低秩潜态矩阵吸收+RoPE', '免展开压57倍至4.22GiB', C.sky], ['③ DualPipe双向对称流水', '气泡砍半藏住跨机专家通信', C.lavender], ['④ 跨机RDMA全局KV记忆池', '310ms直拉首字快15.5倍 ✓', C.sage]],
        's3-c42-': [['① 破三千万小页快表击穿', '免四级遍历白烧两成CPU', C.danger], ['② 禁全局THP同步搬家毛刺', '切按需建议铲除42ms尖峰', C.terracotta], ['③ 预留2M/1G静态大页池', '512倍快表稳守0.18ms尾', C.sky], ['④ sched_ext末级缓存队列', '热核提速7.7x看门狗保底 ✓', C.sage]],
        's3-c43-': [['① 破除8KB全页写刷脏页', '斩断单体云盘三重写放大', C.danger], ['② 日志即数据库+守卫仲裁', '128B纯日志减负64倍流量', C.sky], ['③ 多版本Pageserver拼页', '镜像叠增量配本地LFC缓存', C.lavender], ['④ 14ms零拷贝分支+缩零', '50沙箱省98%盘绑TTL ✓', C.sage]],
        's3-c44-': [['① 破两万服务线性规则链', '告别十万边车吞8TB内存', C.danger], ['② connect源头翻译+Maglev', '0.95µs快40倍素数环保流', C.sky], ['③ 内核L4加密无边车网格', '按需共享L7立省85%内存', C.lavender], ['④ 密封单元+C(64,4)混洗', '63.5万组合近四万倍隔离 ✓', C.sage]],
        's3-g18-': [['① 破4K原图堆叠与点偏', '免烧6.48万词元与15%误点', C.danger], ['② 无障碍SoM角标+2帧滑窗', '砍3.2x词元误点<1.8%', C.sky], ['③ 180ms静默+HitTest回放', '防弹窗顶替支持第K步分叉', C.lavender], ['④ 外部验证器大小模型级联', '78%走快模型立省71%账单 ✓', C.sage]]"""

PLAYER_SCENELABS_INSERT = """    S29: ['全链路任务、模型与回执服务', '/labs/?track=agent#lab-shared-integrated-service', '/labs/integrated-service.zip'],
    A39: ['CPO 硅光节电、功率阶跃与冷板流量账本', '/labs/?track=cloud#lab-frontier-systems-cloud-ledger', '/labs/frontier-systems-cloud.zip'],
    A40: ['MLA 56.89x 压缩、DualPipe 与 RDMA KV 池', '/labs/?track=ai#lab-frontier-ai-mla-kv-ledger', '/labs/frontier-ai-agent.zip'],
    C42: ['128GiB 大页 512x 快表与 sched_ext 局部派发', '/labs/?track=cloud#lab-frontier-systems-cloud-ledger', '/labs/frontier-systems-cloud.zip'],
    C43: ['Safekeeper 64x 写减负与 14ms 零拷贝分支', '/labs/?track=cloud#lab-frontier-systems-cloud-ledger', '/labs/frontier-systems-cloud.zip'],
    C44: ['Cilium eBPF 40x 查表与 C(64,4) 混洗单元', '/labs/?track=cloud#lab-frontier-systems-cloud-ledger', '/labs/frontier-systems-cloud.zip'],
    G18: ['SoM 视觉锚定与验证器模型级联省 71% 账本', '/labs/?track=agent#lab-frontier-agent-cascade-ledger', '/labs/frontier-ai-agent.zip']"""

PRONUNCIATIONS = [
    ("sched_ext", "sched ext"),
    ("HugeTLB", "Huge T L B"),
    ("Pageserver", "Page server"),
    ("Safekeeper", "Safe keeper"),
    ("DualPipe", "Dual Pipe"),
    ("Set-of-Mark", "Set of Mark"),
    ("SoM", "S O M"),
    ("Maglev", "Maglev"),
    ("Cilium", "Cilium"),
    ("CPO", "C P O"),
    ("OCS", "O C S"),
    ("ELSFP", "E L S F P"),
    ("MLA", "M L A"),
    ("RoPE", "RoPE"),
    ("RDMA", "R D M A"),
    ("eBPF", "E B P F"),
    ("KV", "K V"),
    ("TLB", "T L B"),
    ("THP", "T H P"),
    ("NVMe", "N V M E"),
    ("GPU", "G P U"),
    ("CPU", "C P U"),
]


def normalize_spoken(text: str) -> str:
    out = text
    for k, v in PRONUNCIATIONS:
        out = out.replace(k, v)
    return out


def split_sentences_py(narration: str) -> list[str]:
    parts = [p.strip() for p in re.split(r"(?<=[。！？!?；;])", narration) if p.strip()]
    return parts or [narration.strip()]


def get_player_clauses_for_sentences(sentences: list[str]) -> list[list[str]]:
    js = """
const fs = require('fs'), vm = require('vm');
const pl = fs.readFileSync(process.argv[1], 'utf8');
const m = pl.match(/function isAsciiAtom[\\s\\S]*?function splitClauses[\\s\\S]*?\\n  \\}/);
const ctx = {}; vm.createContext(ctx); vm.runInContext(m[0], ctx);
const sents = JSON.parse(process.argv[2]);
console.log(JSON.stringify(sents.map(s => ctx.splitClauses(s, 26))));
"""
    out = subprocess.check_output(
        [NODE_BIN, "-e", js, str(COURSE_SRC / "player.js"), json.dumps(sentences, ensure_ascii=False)],
        text=True,
    )
    return json.loads(out)


def synth_new_audio_tracks(new_ids: list[str]) -> None:
    js_extract = """
const fs = require('fs'), vm = require('vm');
const ctx = { globalThis: {} }; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(process.argv[1], 'utf8'), ctx);
const pl = fs.readFileSync(process.argv[2], 'utf8');
const m = pl.match(/function isAsciiAtom[\\s\\S]*?function splitClauses[\\s\\S]*?\\n  \\}/);
vm.runInContext(m[0], ctx);
const ids = new Set(JSON.parse(process.argv[3]));
const scenes = ctx.InfraSeason3CourseData.tracks.flatMap(t => t.scenes).filter(s => ids.has(s.id));
for (const sc of scenes) {
  for (const st of sc.steps) {
    st.clauses = ctx.splitClauses(st.narration, 26);
  }
}
console.log(JSON.stringify(scenes));
"""
    scenes = json.loads(
        subprocess.check_output(
            [
                NODE_BIN,
                "-e",
                js_extract,
                str(COURSE_SRC / "course-data.js"),
                str(COURSE_SRC / "player.js"),
                json.dumps(new_ids),
            ],
            text=True,
        )
    )
    assert len(scenes) == len(new_ids), f"Expected {len(new_ids)} scenes, got {len(scenes)}"

    manifest_path = DIST_AUDIO / "timelines.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        for sc in scenes:
            sid = sc["id"]
            pcm = bytearray(bytes(round(0.45 * SAMPLE_RATE) * 2))
            cursor = 0.45
            frames = []
            part = 0
            for st_idx, st in enumerate(sc["steps"]):
                sents = split_sentences_py(st["narration"])
                per_sent_clauses = get_player_clauses_for_sentences(sents)
                flat_clauses = st["clauses"]
                clause_cursor = 0
                for sent, s_clauses in zip(sents, per_sent_clauses):
                    part += 1
                    txt_p = tmp_dir / f"{sid}_{part}.txt"
                    aiff_p = tmp_dir / f"{sid}_{part}.aiff"
                    wav_p = tmp_dir / f"{sid}_{part}.wav"
                    txt_p.write_text(normalize_spoken(sent), encoding="utf-8")
                    subprocess.run(
                        ["/usr/bin/say", "-v", "Tingting", "-r", "195", "-f", str(txt_p), "-o", str(aiff_p)],
                        check=True,
                    )
                    subprocess.run(
                        ["/usr/bin/afconvert", "-f", "WAVE", "-d", f"LEI16@{SAMPLE_RATE}", "-c", "1", str(aiff_p), str(wav_p)],
                        check=True,
                    )
                    with wave.open(str(wav_p), "rb") as wf:
                        raw = wf.readframes(wf.getnframes())
                        dur = wf.getnframes() / SAMPLE_RATE
                    sent_start = cursor
                    pcm.extend(raw)
                    cursor += dur
                    tot_chars = max(1, sum(len(c) for c in s_clauses))
                    acc = 0
                    for c_text in s_clauses:
                        c_start = round(sent_start + dur * (acc / tot_chars), 3)
                        acc += len(c_text)
                        c_end = round(sent_start + dur * (acc / tot_chars), 3)
                        if c_end <= c_start:
                            c_end = round(c_start + 0.05, 3)
                        cl_idx = min(clause_cursor, len(flat_clauses) - 1)
                        clause_cursor += 1
                        frames.append([c_start, c_end, sid, st_idx, cl_idx])
                    pcm.extend(bytes(round(0.15 * SAMPLE_RATE) * 2))
                    cursor += 0.15
                pcm.extend(bytes(round(0.25 * SAMPLE_RATE) * 2))
                cursor += 0.25
            pcm.extend(bytes(round(0.60 * SAMPLE_RATE) * 2))
            cursor += 0.60

            full_wav = tmp_dir / f"{sid}_full.wav"
            with wave.open(str(full_wav), "wb") as out_wf:
                out_wf.setnchannels(1)
                out_wf.setsampwidth(2)
                out_wf.setframerate(SAMPLE_RATE)
                out_wf.writeframes(bytes(pcm))

            dst_m4a = DIST_AUDIO / f"{sid}.m4a"
            subprocess.run(
                [
                    "/usr/bin/afconvert",
                    "-f",
                    "m4af",
                    "-d",
                    "aac@24000",
                    "-c",
                    "1",
                    "-b",
                    "40000",
                    str(full_wav),
                    str(dst_m4a),
                ],
                check=True,
            )
            manifest["tracks"][sid] = {
                "file": f"{sid}.m4a",
                "duration": round(cursor, 3),
                "bytes": dst_m4a.stat().st_size,
                "frames": frames,
            }
            print(f"Synthesized {sid}.m4a: {round(cursor, 1)}s, {dst_m4a.stat().st_size} bytes, {len(frames)} beats")

    manifest_path.write_text(
        json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + "\n",
        encoding="utf-8",
    )


def main() -> None:
    # 1. Patch src/course/course-data.js (idempotent)
    cd_path = COURSE_SRC / "course-data.js"
    cd_raw = cd_path.read_text(encoding="utf-8")
    if "id: 'A39'" not in cd_raw:
        anchor_ai = "              oStep('04 · 生产线上长尾难例挖掘与数据飞轮：把每一次用户差评变成升级燃料', '自动捕获线上高不确定度与人工接管脱敏轨迹，向量聚类去重后精准回流增量微调', '静态离线数据集永远盖不全真实世界千奇百怪的新界面与边缘角落；线上服务网关实时筛选用户点踩修正、工具调用连败与置信度摇摆的脱敏样本，用嵌入聚类挑出高价值盲区新题定向合成扩充，周周迭代越用越聪明！', '严守隐私脱敏清理与金丝雀旧能力防遗忘回归门禁，让数据飞轮高速安全转起来。', 's3-a38-flywheel', '贯通线上脱敏失败轨迹捕获、语义盲区主动挖掘与防遗忘回归测试，构筑自我进化数据飞轮。')\n            ]\n          }"
        assert anchor_ai in cd_raw, "A38 anchor not found"
        cd_raw = cd_raw.replace(anchor_ai, anchor_ai + AI_NEW_JS, 1)

        anchor_cl = "              oStep('04 · 稀疏精确字面匹配加稠密语义向量：倒数排序融合与交叉编码精排双剑合璧', '报错码单号靠词频倒排百发百中，同义改写靠向量心领神会，按名次倒数免调参稳健融合', '纯语义向量搜长篇大意很强，遇到精确错误码、内部接口名或生僻工单号却常常张冠李戴；工业级检索引擎永远并行跑词频倒排索引与稠密向量检索两路召回，用不挑分数尺度的倒数排序公式融合成五十条候选，最后过轻量交叉编码器重排锁死前五名！', '精确字面不漏单、深层语义懂弦外音、前置权限零越界，铸就现代智能检索黄金标准。', 's3-c41-rrf', '融合稀疏倒排精确匹配、稠密向量语义召回与交叉编码器精排，打造高召回零越界混合检索栈。')\n            ]\n          }"
        assert anchor_cl in cd_raw, "C41 anchor not found"
        cd_raw = cd_raw.replace(anchor_cl, anchor_cl + CLOUD_NEW_JS, 1)

        anchor_ag = "              oStep('04 · 跨会话长期记忆准入铁闸：强制绑定用户原话证据，拒把模型脑补洗白入库', '压缩摘要禁升格为系统特权指令，长期偏好入库必带原话出处与新旧时间戳取代链', '后台异步从长对话提炼跨会话长期记忆时，若把模型自己猜测的错误结论存进记忆库，下次新开会话就会变成甩不掉的顽固偏见！入库门禁必须强制核验用户明确原话片段并记录新偏好取代旧偏好的时间链，检索时先过租户硬隔离再重排。', '三温区稳缓存、成对迟滞巧压缩、原话铁证净记忆，让智能体百轮长跑始终清醒敏捷！', 's3-g17-memory', '落实长期记忆原话出处核验、取代时间链管理与租户前置过滤，防止幻觉沉淀与跨会话污染。')\n            ]\n          }"
        assert anchor_ag in cd_raw, "G17 anchor not found"
        cd_raw = cd_raw.replace(anchor_ag, anchor_ag + AGENT_NEW_JS, 1)
        cd_path.write_text(cd_raw, encoding="utf-8")

    # 2. Patch src/course/course-en-data.js
    en_path = COURSE_SRC / "course-en-data.js"
    en_raw = en_path.read_text(encoding="utf-8")
    m_en = re.search(r"globalThis\.InfraCourseEnglishData\s*=\s*(\{[\s\S]*\});", en_raw)
    assert m_en, "Could not parse InfraCourseEnglishData"
    en_obj = json.loads(m_en.group(1))
    for sid, payload in EN_EPISODES.items():
        en_obj[sid] = payload
    tot_steps = sum(len(v.get("stepsEn", [])) for v in en_obj.values())
    en_path.write_text(
        f"/* === Native English Studio Companion ({len(en_obj)} Scenes / {tot_steps} Steps / Beat-Synced Subtitles) === */\n"
        f"globalThis.InfraCourseEnglishData = {json.dumps(en_obj, ensure_ascii=False)};\n",
        encoding="utf-8",
    )

    # 3. Patch src/course/player.js & src/course/index.html
    pl_path = COURSE_SRC / "player.js"
    pl_raw = pl_path.read_text(encoding="utf-8")
    if "'s3-a39-dspwall'" not in pl_raw:
        stage_anchor = "      's3-dr-drill':"
        assert stage_anchor in pl_raw, "s3-dr-drill anchor missing"
        pl_raw = pl_raw.replace(stage_anchor, PLAYER_STAGES_INSERT + stage_anchor, 1)

        cmap_anchor = "        's3-c41-': [['① 分层小世界图跳表寻路', '高速加街巷对数级近邻', C.sky], ['② 内存压缩指路+闪存大图', '省九成内存稳守五毫秒', C.lavender], ['③ 图内前置位图权限过滤', '借道跳板根除零召回惨剧', C.terracotta], ['④ 倒排字面+向量融合精排', '倒数排序双剑合璧 ✓', C.sage]]"
        assert cmap_anchor in pl_raw, "s3-c41- cmap4 anchor missing"
        pl_raw = pl_raw.replace(cmap_anchor, PLAYER_CMAP4_INSERT, 1)

        lab_anchor = "    S29: ['全链路任务、模型与回执服务', '/labs/?track=agent#lab-shared-integrated-service', '/labs/integrated-service.zip']"
        assert lab_anchor in pl_raw, "S29 SCENE_LABS anchor missing"
        pl_raw = pl_raw.replace(lab_anchor, PLAYER_SCENELABS_INSERT, 1)

    for old, new in [
        ("生产实战 · 66 节", "生产实战 · 72 节"),
        ("第三季 · 66 节精讲", "第三季 · 72 节精讲"),
        ("Production · 66", "Production · 72"),
        ("PRODUCTION · 66", "PRODUCTION · 72"),
        ("126 Episodes", "132 Episodes"),
        ("共 126 幕", "共 132 幕"),
        ("全部 126 幕", "全部 132 幕"),
        ("all 126 animated episodes", "all 132 animated episodes"),
    ]:
        pl_raw = pl_raw.replace(old, new)
    pl_path.write_text(pl_raw, encoding="utf-8")

    idx_path = COURSE_SRC / "index.html"
    idx_raw = idx_path.read_text(encoding="utf-8")
    idx_raw = idx_raw.replace("生产实战 · 66 节", "生产实战 · 72 节").replace("第三季 · 66 节精讲", "第三季 · 72 节精讲")
    idx_path.write_text(idx_raw, encoding="utf-8")

    # 4. Synthesize 6 real Tingting .m4a tracks & update timelines.json
    synth_new_audio_tracks(["A39", "A40", "C42", "C43", "C44", "G18"])
    print("Wave 64 Studio 132-episode upgrade complete.")


if __name__ == "__main__":
    main()
