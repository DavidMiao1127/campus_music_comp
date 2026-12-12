import { mountInvitation } from './invitation.js';

const questions = [
  { title: '有朋友第一次来清华园找你，你最想带 ta 做什么？', choices: ['get二校门打卡照', '漫步近春园', '展示清华小紫车', '邺架轩刷夜', '食堂突击队'], genres: ['pop','folk','electronic','folk'] },
  { title: '刚刚忙完一天的工作，和朋友约了夜宵，你会选择：', choices: ['紫操夜聊', '在五道口胡吃海喝', '桃李小聚一场', '会议室狂欢', '只要是吃的都可以'], genres: ['folk','rock','pop','rock'] },
  { title: '如果要为学生节贡献一份力量，你最想负责：', choices: ['写一段让观众记住的开场词。', '设计灯光、音效和主视觉。', '排练一个精彩绝伦的节目。', '策划一个出其不意的过场环节。', '负责订美味的工作餐'], genres: ['pop','electronic','pop','rock'] },
  { title: '晚上你和朋友走在回宿舍的路上，你最可能：', choices: ['恨不得讲完今天做的每一件事。', '打卡月光长跑', '我必须立刻回到寝室睡觉！', '提议去紫操场走几圈。', '我必须立刻前往桃李进食！'], genres: ['folk','rock','folk','electronic'] },
  { title: '如果你在清华的生活是一首歌，你的副歌属于：', choices: ['宿舍', '图书馆', '一教到六教', '操场和体育馆', '食堂'], genres: ['pop','folk','electronic','rock'] },
  { title: '你们要为一门课做小组展示，你最想负责：', choices: ['把内容讲成一个让全班都能听进去的故事。', '提出一个鲜明的观点，让展示更有冲击力。', '设计ppt、音效和互动方式，让现场眼前一亮。', '写出有节奏、有个人风格的讲述词。', '思考讨论完后吃什么。'], genres: ['pop','rock','electronic','electronic'] },
  { title: '你要送朋友一份生日礼物，会选择：', choices: ['一本写满共同回忆的小册子。', '一份DIY礼物。', '一个标新立异、搞怪有趣的小玩意。', '带TA去体验一件一直想做却没敢做的事。', '请TA一起去饱餐一顿'], genres: ['folk','electronic','electronic','rock'] },
  { title: '在一群刚认识的人面前，你通常怎样打开话题？', choices: ['分享最近园子里的八卦。', '询问对方的家乡。', '聊一聊最近的新闻。', '讨论感情经历。', '问对方喜欢吃什么'], genres: ['pop','folk','rock','pop'] },
  { title: '如果你的生活有一段片尾画面，你希望它是：', choices: ['一群人在灯光下挥手，笑着唱完最后一句。', '你走进一条闪着光的街，故事还会继续。', '你回头看镜头，说出一直想说的话。', '黄昏的路、熟悉的人，和不用解释的安静。', '一桌热腾腾的饭菜。'], genres: ['pop','electronic','rock','folk'] },
  { title: '如果校园歌手大赛的舞台上，只能留下一个让你反复回味的瞬间，你希望是：', choices: ['副歌响起，全场自然而然地跟着唱。', '伴奏慢下来，一句歌词突然唱中了你的心事。', '灯光和声音一起变化，熟悉的旋律有了全新的感觉。', '鼓点落下，整支乐队把现场情绪推到最高。', '听歌时嘴里美味的零食。'], genres: ['pop','folk','electronic','rock'] }
];

const personas = {
  pop: { genre:'流行 Pop', icon:'♫', text:'园子里最普遍的温柔表达，藏着六教的晚风、紫操的星光与少年心事。旋律流畅舒展，以真诚的共情打动每一个人，把属于清华人平凡的日常与热爱唱进大家心里。' },
  rock: { genre:'摇滚 Rock', icon:'⚡', text:'以铿锵节奏表达态度，清醒思辨、自信有力。带着“行胜于言”的信念与锐气，把理想与担当写进词句，不囿于刻板印象，是清华青年热血而独立的声音。' },
  electronic: { genre:'电子 Electronic', icon:'✦', text:'好奇敢闯、擅长突破边界，习惯用严谨的逻辑搭建新奇构想。如同在主楼实验室里不断试错探索的追光者，融合理性思维与浪漫想象，敢于尝试未曾见过的声音。' },
  folk: { genre:'民谣 Folk', icon:'♪', text:'承袭清华校园民谣的底色，一把吉他、一段故事。在荷塘月色、梧桐树荫里打捞细碎感受，于老馆书架、西体晚风里沉淀少年心绪，以朴素沉静的笔触，诉说思考、成长与远方。' },
  foodie: { genre:'隐藏人格 · 美食节拍', icon:'🍜', text:'对你来说，校园生活的节奏由下一顿饭决定。紫操夜聊、桃李小聚、五道口夜宵，都是你和朋友创造回忆的现场。你的专属背景音乐，是一句响亮的：“先吃饭！”喂喂！你走错了，这里是综体不是食堂！' }
};
const playlistByGenre = {
  rock: [
    { title:'Counting Stars', art:'counting-stars.jpg' },
    { title:'绝不可以', art:'never.webp', coverNote:'音乐剧《赵氏孤儿》封面' },
    { title:'我是如此相信', art:'believe.jpg' },
    { title:'逆光', art:'against.jpg' }
  ],
  electronic: [
    { title:'Bang Bang', art:'bang-bang.jpg' },
    { title:'光之翼', art:'wings.jpg' },
    { title:'The Ocean (from "Legendary")', art:'ocean.jpg' },
    { title:'不同凡想', art:'different.jpg' }
  ],
  pop: [
    { title:'疼', art:'pain.webp' },
    { title:'Rise Up', art:'rise-up.jpg' },
    { title:'底细', art:'details.jpg' },
    { title:'洋葱', art:'onion.jpg' }
  ],
  folk: [
    { title:'滴水一生', art:'water.jpg' },
    { title:'寻找野蔷薇', art:'wild-rose.jpg', coverNote:'封面取自戴佩妮《野蔷薇》原曲专辑' },
    { title:'橄榄树下的一念之间', art:'olive-tree.jpg', coverNote:'封面取自齐豫演唱的《橄榄树》版本' },
    { title:'山灵', art:'spirit.jpg' }
  ]
};
const app = document.getElementById('app');
let answers = [];
let current = -1;
let resultKey = null;
let playlist = [];
let invitationDraft = null;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function home(){
  current = -1;
  invitationDraft = null;
  app.innerHTML = `<section class="screen hero" aria-labelledby="cover-title"><div class="hero-content"><div class="eyebrow">清华大学第36届校园歌手大赛</div><h1 id="cover-title">电子邀请函</h1><p>十道题，解锁你的清华音乐人格</p><button class="note-button" id="start" aria-label="开始测试"><svg viewBox="20 0 80 100" fill="currentColor" aria-hidden="true"><path d="M65 12v51.5c-3.7-2.8-9.3-3.8-15.1-2.4-9.1 2.1-15 9-13.2 15.4 1.8 6.4 10.5 9.7 19.6 7.6 9.4-2.2 15.6-9.5 15.6-16.4V29l21-5V11L65 17z"/></svg></button><span class="start-label">点击音符 · 开始测试</span></div><div class="hero-foot">THE 36TH CAMPUS SINGER COMPETITION</div></section>`;
  document.getElementById('start').addEventListener('click', beginQuiz);
}

function beginQuiz(){
  answers = [];
  invitationDraft = { nickname: '', portrait: null };
  showQuestion(0);
}

function showQuestion(index){
  current=index;
  const q=questions[index];
  const questionNumber = index + 1;
  const questionLabel = String(questionNumber).padStart(2, '0');
  const total = questions.length;
  app.innerHTML = `<section class="screen quiz"><div class="quiz-inner">
    <div class="topline"><button class="back" id="back">‹ ${index===0?'返回首页':'上一题'}</button><span class="brand">正当歌/你的音乐人格</span></div>
    <div class="progress-row">
      <span class="progress-note" aria-hidden="true">♫</span>
      <span class="count" aria-hidden="true">${questionLabel} / ${total}</span>
      <div class="segments" role="progressbar" aria-label="答题进度" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${questionNumber}" aria-valuetext="第${questionNumber}题，共${total}题">
        ${questions.map((_, i) => `<span class="${i < index ? 'active' : i === index ? 'active current' : ''}"></span>`).join('')}
      </div>
    </div>
    <div class="question-wrap"><div class="number">${questionLabel}</div><h1 class="question">${esc(q.title)}</h1><div class="options">${q.choices.map((v,i)=>`<button class="option ${i===4?'easter':''}" data-answer="${i}"><span class="letter">${'ABCDE'[i]}</span><span class="label">${esc(v)}</span></button>`).join('')}</div></div>
  </div></section>`;
  document.getElementById('back').onclick=()=>index===0?home():showQuestion(index-1);
  document.querySelectorAll('[data-answer]').forEach(el=>el.onclick=()=>{
    answers[index]=Number(el.dataset.answer);
    answers.length=index+1;
    if(questionNumber===total)showResult();else showQuestion(index+1);
  });
}

function computeResult(){
  const e=answers.filter(a=>a===4).length;
  const scores=Object.fromEntries(['pop','folk','electronic','rock'].map(k=>[k,0]));
  answers.forEach((a,i)=>{if(a<4)scores[questions[i].genres[a]]++});
  if(e>=6)return {key:'foodie',scores,e};
  const best=Math.max(...Object.values(scores));
  const tied=Object.keys(scores).filter(k=>scores[k]===best);
  const key=tied.length===1?tied[0]:answers.map((a,i)=>a<4?questions[i].genres[a]:null).reverse().find(k=>tied.includes(k));
  return {key,scores,e};
}

function showResult(){
  current=10;
  const {key}=computeResult(),p=personas[key];
  resultKey=key;
  app.innerHTML = `<section class="screen result"><div class="result-inner">
    <div class="topline"><button class="back" id="result-home">‹ 返回首页</button><span class="brand">正当歌/你的音乐人格</span></div>
    <article class="result-card">
      <span class="result-kicker">你的清华音乐人格 · ${key==='foodie'?'隐藏款':'测试结果'}</span>
      <div class="persona-mark" aria-hidden="true">${p.icon}</div>
      <h1>${p.genre}</h1>
      <p class="description">${p.text}</p>
    </article>
    <div class="result-actions">
      <button class="action" id="playlist-start">开启你的专属校歌赛歌单</button>
      <button class="action" id="invitation-start">生成你的专属电子邀请函</button>
      <button class="action secondary" id="retry">再测一次</button>
    </div>
  </div></section>`;
  document.getElementById('result-home').onclick=home;
  document.getElementById('retry').onclick=beginQuiz;
  document.getElementById('playlist-start').onclick=startPlaylist;
  document.getElementById('invitation-start').onclick=showInvitation;
}

function showInvitation(){
  mountInvitation(app, resultKey, personas[resultKey].genre, invitationDraft, () => {
    showResult();
    document.getElementById('invitation-start').focus();
  });
}

function shuffled(items){
  const out=[...items];
  for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
  return out;
}

function startPlaylist(){
  if(resultKey==='foodie'){
    playlist=shuffled(Object.entries(playlistByGenre).map(([genre,songs])=>({ ...songs[Math.floor(Math.random()*songs.length)], genre })));
  }else{
    playlist=shuffled(playlistByGenre[resultKey].map(song=>({...song,genre:resultKey})));
  }
  showSong(0);
}

function showSong(index){
  current=11+index;
  const song=playlist[index],p=personas[song.genre];
  const cover=song.art?`<img src="assets/albums/${song.art}" alt="${esc(song.coverNote||song.title+'的专辑封面')}" draggable="false">`:`<span class="missing-cover" aria-label="暂无可确认的专辑封面"></span>`;
  app.innerHTML=`<section class="screen playlist-page"><div class="playlist-inner"><div class="topline"><button class="back" id="song-back">‹ ${index===0?'返回人格结果':'上一首'}</button><span class="brand">正当歌 / 专属歌单</span></div><div class="song-main"><div class="song-meta"><span class="result-kicker">${resultKey==='foodie'?'清华干饭侠 · 四种曲风各一首':esc(p.genre)+' · 专属歌单'}</span><div class="song-counter">${String(index+1).padStart(2,'0')} <span>/ 04</span></div><h1>${esc(song.title)}</h1>${song.coverNote||song.missingNote?`<p>${esc(song.coverNote||song.missingNote)}</p>`:''}</div><div class="record-stage"><div class="vinyl" aria-label="${esc(song.title)}的旋转唱片"><div class="vinyl-cover">${cover}</div><div class="vinyl-hole"></div></div><span class="record-shadow"></span></div></div><div class="song-controls"><div class="track-dots" aria-label="第${index+1}首，共四首">${playlist.map((_,i)=>`<span class="${i===index?'active':''}"></span>`).join('')}</div><button class="action" id="song-next">${index===3?'返回人格结果':'下一首'}</button></div></div></section>`;
  document.getElementById('song-back').onclick=()=>index===0?showResult():showSong(index-1);
  document.getElementById('song-next').onclick=()=>index===3?showResult():showSong(index+1);
}

home();
