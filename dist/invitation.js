const eventName = '清华大学第36届校园歌手大赛';
const defaultNickname = '清华听众';
const typeface = '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';
const accents = {
  pop: '#ff9bc6',
  rock: '#ffc470',
  electronic: '#8deafb',
  folk: '#c7ec9a',
  foodie: '#ffae85'
};

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}

function drawCover(ctx, image, x, y, width, height) {
  const imageWidth = image.naturalWidth || image.width;
  const imageHeight = image.naturalHeight || image.height;
  const ratio = width / height;
  const cropWidth = Math.min(imageWidth, imageHeight * ratio);
  const cropHeight = Math.min(imageHeight, imageWidth / ratio);
  ctx.drawImage(
    image,
    (imageWidth - cropWidth) / 2, (imageHeight - cropHeight) / 2, cropWidth, cropHeight,
    x, y, width, height
  );
}

function drawText(ctx, content, y, size, color, weight = 800, maxWidth = 600) {
  ctx.font = `${weight} ${size}px ${typeface}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(content, ctx.canvas.width / 2, y, maxWidth);
}

function ring(ctx, radius, color, width, start = 0, end = Math.PI * 2) {
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.arc(256, 256, radius, start, end);
  ctx.stroke();
}

function drawAvatar(canvas, portrait, accent) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingQuality = 'high';

  const plate = ctx.createLinearGradient(52, 30, 450, 490);
  plate.addColorStop(0, '#67312e');
  plate.addColorStop(.48, '#271820');
  plate.addColorStop(1, '#462328');
  ctx.fillStyle = plate;
  ctx.beginPath();
  ctx.arc(256, 256, 230, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(256, 256, 180, 0, Math.PI * 2);
  ctx.clip();
  if (portrait) {
    ctx.fillStyle = '#271820';
    ctx.fillRect(76, 76, 360, 360);
    ctx.drawImage(portrait, 76, 76, 360, 360);
  } else {
    const glow = ctx.createRadialGradient(290, 156, 0, 256, 256, 230);
    glow.addColorStop(0, '#8c382b');
    glow.addColorStop(1, '#25141d');
    ctx.fillStyle = glow;
    ctx.fillRect(76, 76, 360, 360);
    for (const radius of [116, 142, 169]) {
      ring(ctx, radius, '#ffab792e', 2);
    }
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.ellipse(224, 312, 42, 30, -.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(250, 174, 16, 138);
    ctx.beginPath();
    ctx.moveTo(250, 173);
    ctx.lineTo(330, 149);
    ctx.lineTo(330, 184);
    ctx.lineTo(250, 207);
    ctx.fill();
  }
  ctx.restore();

  ring(ctx, 182, '#ffecd083', 5);
  ring(ctx, 195, accent, 5);
  ring(ctx, 214, '#fff3d34a', 2);
  ring(ctx, 230, '#ff9c6290', 3);
  ctx.lineCap = 'round';
  ring(ctx, 216, accent, 10, -2.86, -1.42);
  ring(ctx, 216, '#fff4da', 10, .25, .68);
  ring(ctx, 216, accent, 10, .79, 1.52);
  ring(ctx, 228, accent, 5, -.72, -.25);
  ring(ctx, 228, accent, 5, 2.11, 2.62);
}

function drawSpectrum(ctx, x, y, levels, color) {
  ctx.fillStyle = color;
  levels.forEach((height, index) => {
    const barX = x + index * 12;
    ctx.fillRect(barX, y - height / 2, 5, height);
  });
}

function drawInvitation(canvas, avatar, artwork, nickname, genre, accent) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  const paper = ctx.createLinearGradient(0, 270, width, height);
  paper.addColorStop(0, '#461b21');
  paper.addColorStop(.62, '#2c1820');
  paper.addColorStop(1, '#4a2024');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, width, height);

  if (artwork) {
    ctx.imageSmoothingQuality = 'high';
    drawCover(ctx, artwork, 0, 0, width, 363);
    const fade = ctx.createLinearGradient(0, 294, 0, 363);
    fade.addColorStop(0, 'transparent');
    fade.addColorStop(1, '#441b21');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 294, width, 69);
  } else {
    drawText(ctx, '正当歌', 158, 108, '#fff1db');
    drawText(ctx, eventName, 244, 28, '#ffd3a6');
  }

  ctx.strokeStyle = '#ffab701e';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 48; x < width - 32; x += 26) {
    ctx.moveTo(x, 366);
    ctx.lineTo(x, 795);
  }
  for (let y = 366; y < 795; y += 26) {
    ctx.moveTo(40, y);
    ctx.lineTo(width - 40, y);
  }
  ctx.stroke();

  const halo = ctx.createRadialGradient(360, 483, 52, 360, 483, 235);
  halo.addColorStop(0, `${accent}72`);
  halo.addColorStop(1, `${accent}00`);
  ctx.fillStyle = halo;
  ctx.fillRect(125, 322, 470, 396);

  ctx.save();
  ctx.globalAlpha = .56;
  drawSpectrum(ctx, 64, 477, [14, 26, 38, 64, 46, 25, 16, 10], accent);
  drawSpectrum(ctx, 566, 477, [10, 16, 25, 46, 64, 38, 26, 14], accent);
  ctx.restore();

  ctx.drawImage(avatar, 216, 332, 288, 288);
  drawText(ctx, nickname, 640, 50, '#fff6e7', 900);
  drawText(ctx, '你的清华音乐人格', 702, 24, '#ffd1b3', 700);
  drawText(ctx, genre, 755, 48, accent, 900);

  ctx.strokeStyle = '#ffbd8b80';
  ctx.setLineDash([6, 8]);
  ctx.beginPath();
  ctx.moveTo(58, 822);
  ctx.lineTo(width - 58, 822);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = accent;
  ctx.fillRect(42, 819, 6, 6);
  ctx.fillRect(width - 48, 819, 6, 6);

  drawText(ctx, '诚邀你来到「正当歌」现场', 876, 34, '#fff5e4', 900);
  drawText(ctx, eventName, 930, 26, '#ffc5a2', 700);

  ctx.strokeStyle = '#ffd3a86b';
  ctx.lineWidth = 2;
  ctx.strokeRect(15, 15, width - 30, height - 30);
}

async function makePortrait(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = await loadImage(url);
    const square = document.createElement('canvas');
    square.width = square.height = 512;
    const ctx = square.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    drawCover(ctx, image, 0, 0, square.width, square.height);
    return square;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function savePng(canvas, filename, feedback) {
  canvas.toBlob(blob => {
    if (!blob) {
      feedback.textContent = '图片生成失败，请重试。';
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    feedback.textContent = '已生成 PNG 图片。';
  }, 'image/png');
}

export function mountInvitation(app, genreKey, genre, draft, onBack) {
  app.innerHTML = `<section class="screen invitation-page" aria-labelledby="invitation-title"><div class="invitation-inner">
    <div class="topline"><button class="back" id="invitation-back" type="button">‹ 返回人格结果</button><span class="brand">正当歌/你的音乐人格</span></div>
    <header class="invitation-heading"><h1 id="invitation-title" tabindex="-1">你的专属电子邀请函</h1></header>
    <div class="invitation-layout">
      <canvas class="invitation-poster" id="invitation-poster" width="720" height="982" role="img"></canvas>
      <div class="invitation-editor">
        <h2>定制你的邀请函</h2>
        <div class="invitation-field">
          <label for="invitation-nickname">昵称</label>
          <input id="invitation-nickname" type="text" maxlength="20" autocomplete="nickname" placeholder="输入你的昵称">
        </div>
        <div class="invitation-photo-row">
          <canvas id="invitation-avatar" width="512" height="512" aria-hidden="true"></canvas>
          <div class="invitation-photo-controls">
            <input id="invitation-photo" type="file" accept="image/*" hidden>
            <button id="invitation-upload" class="invitation-button" type="button">上传头像</button>
            <p>头像在本机生成。</p>
          </div>
        </div>
        <div class="invitation-buttons">
          <button id="invitation-save" class="invitation-button primary" type="button" disabled>保存邀请函</button>
          <button id="invitation-save-avatar" class="invitation-button" type="button" disabled>保存头像</button>
        </div>
        <p id="invitation-feedback" class="invitation-feedback" role="status"></p>
      </div>
    </div>
  </div></section>`;

  const page = app.querySelector('.invitation-page');
  const poster = page.querySelector('#invitation-poster');
  const avatar = page.querySelector('#invitation-avatar');
  const nickname = page.querySelector('#invitation-nickname');
  const photo = page.querySelector('#invitation-photo');
  const upload = page.querySelector('#invitation-upload');
  const save = page.querySelector('#invitation-save');
  const saveAvatar = page.querySelector('#invitation-save-avatar');
  const feedback = page.querySelector('#invitation-feedback');
  const accent = accents[genreKey];
  let artwork;
  let photoRequest = 0;

  page.style.setProperty('--invitation-accent', accent);
  nickname.value = draft.nickname;

  function renderPoster() {
    const name = draft.nickname.trim() || defaultNickname;
    drawInvitation(poster, avatar, artwork, name, genre, accent);
    poster.setAttribute('aria-label', `${eventName}《正当歌》电子邀请函。诚邀 ${name} 来到现场。你的清华音乐人格：${genre}。`);
  }

  function renderAvatar() {
    drawAvatar(avatar, draft.portrait, accent);
    upload.textContent = draft.portrait ? '更换头像' : '上传头像';
    saveAvatar.disabled = !draft.portrait;
  }

  page.querySelector('#invitation-back').onclick = onBack;
  nickname.oninput = () => {
    draft.nickname = nickname.value;
    renderPoster();
  };
  upload.onclick = () => photo.click();
  photo.onchange = async () => {
    const file = photo.files[0];
    if (!file) return;
    photo.value = '';
    const request = ++photoRequest;
    feedback.textContent = '正在生成头像…';
    try {
      const portrait = await makePortrait(file);
      if (request !== photoRequest || !page.isConnected) return;
      draft.portrait = portrait;
      renderAvatar();
      renderPoster();
      feedback.textContent = '头像已更新。';
    } catch {
      if (request === photoRequest && page.isConnected) {
        feedback.textContent = '无法打开这张图片，请换一张 JPG、PNG 或 WebP。';
      }
    }
  };
  save.onclick = () => savePng(poster, '正当歌-电子邀请函.png', feedback);
  saveAvatar.onclick = () => savePng(avatar, '正当歌-专属头像.png', feedback);

  renderAvatar();
  renderPoster();
  page.querySelector('#invitation-title').focus({ preventScroll: true });
  window.scrollTo(0, 0);

  loadImage(new URL('./assets/invitation-art.jpg', import.meta.url))
    .then(image => { artwork = image; })
    .catch(() => { feedback.textContent = '活动主视觉加载失败，可以先保存文字版邀请函。'; })
    .finally(() => {
      if (!page.isConnected) return;
      renderPoster();
      save.disabled = false;
    });
  document.fonts.ready.then(() => {
    if (page.isConnected) renderPoster();
  });
}
