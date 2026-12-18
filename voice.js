// Голосовой чат в комнате. Демо: голоса друзей имитируются синтезом речи,
// микрофон пользователя используется только для индикатора «вы говорите» и никуда не передаётся.
const voicePhrases = [
  ['Вот это кадр!', 'Вот это кадр!'],
  ['Музыка тут шикарная', 'Музыка тут шикарная'],
  ['Подожди, а это кто?', 'Подожди, а это кто?'],
  ['Сейчас будет поворот, я чувствую', 'Сейчас будет поворот, я чувствую'],
  ['Я так и знал!', 'Я так и знала!'],
  ['Ха-ха, лучший момент', 'Ха-ха, лучший момент'],
  ['Давай потом обсудим финал', 'Давай потом обсудим финал'],
  ['Сохрани этот момент в закладки', 'Сохрани этот момент в закладки']
];
let voice = {joined:false, muted:false, duck:true, captions:true, sound:true, volume:70, speaking:'', lines:[]};
let voiceStop = () => {};

function voiceMates() {
  const friends = socialPeople.filter(person => profile.friends.includes(person.id));
  return (friends.length >= 2 ? friends : socialPeople).slice(0, 2);
}
function voiceToggle(key, label, on, icon) {
  return '<button type="button" class="chip" data-voice="' + key + '" aria-pressed="' + on + '">' + icon + ' ' + label + '</button>';
}
function voiceMarkup() {
  const mates = voiceMates();
  if (!voice.joined) {
    return '<div class="voice-head"><div><h3>Голосовой чат</h3><p class="meta">' + mates.map(person => person.name).join(' и ') + ' уже говорят. Обсуждайте фильм голосом, не отвлекаясь на чат.</p></div>' +
      '<div class="avatars tight">' + mates.map(person => ava(person, 'sm')).join('') + '</div></div>' +
      '<button type="button" class="btn primary voice-join" data-voice="join">🎧 Подключиться к голосу</button>';
  }
  const me = {id:'me', name:'Вы'};
  const tiles = [me, ...mates].map(person => {
    const speaking = voice.speaking === person.id;
    const muted = person.id === 'me' && voice.muted;
    return '<div class="voice-person' + (speaking ? ' speaking' : '') + '" data-person="' + person.id + '">' +
      (person.id === 'me' ? ava(null) : ava(person)) +
      '<span>' + escape(person.name) + '</span><small>' + (muted ? '🔇 микрофон выкл.' : speaking ? 'говорит…' : 'в эфире') + '</small></div>';
  }).join('');
  return '<div class="voice-head"><div><h3>Голосовой чат <span class="live-dot" aria-hidden="true"></span></h3><p class="meta">3 участника · ' + (voice.mic ? 'ваш микрофон подключён' : 'микрофон недоступен — вы слышите друзей') + '</p></div>' +
    '<button type="button" class="btn voice-leave" data-voice="leave">Выйти</button></div>' +
    '<div class="voice-people">' + tiles + '</div>' +
    (voice.captions ? '<div class="voice-captions" id="voice-captions" aria-live="polite">' + (voice.lines.length ? voice.lines.slice(-2).map(line => '<p><b>' + escape(line.name) + ':</b> ' + escape(line.text) + '</p>').join('') : '<p class="meta">Здесь появится текст того, что говорят друзья.</p>') + '</div>' : '') +
    '<div class="voice-controls">' +
      voiceToggle('mute', voice.muted ? 'Включить микрофон' : 'Микрофон', !voice.muted, voice.muted ? '🔇' : '🎙') +
      voiceToggle('duck', 'Тише фильм, когда говорят', voice.duck, '🔉') +
      voiceToggle('captions', 'Текст голоса', voice.captions, '💬') +
      voiceToggle('sound', 'Звук голосов', voice.sound, '🔊') +
    '</div>' +
    '<label class="voice-volume"><span>Громкость голосов</span><input type="range" min="0" max="100" step="5" value="' + voice.volume + '" data-voice="volume" aria-label="Громкость голосов"><output>' + voice.volume + '%</output></label>' +
    '<p class="meta voice-note">Демо: голоса друзей имитируются. Ваш микрофон нужен только для индикатора и никуда не передаётся.</p>';
}
function wireVoice(code, video) {
  const box = document.querySelector('#voice');
  if (!box) return () => {};
  let timer = 0, hush = 0, raf = 0, stream = null, audio = null, alive = true;
  const draw = () => { if (alive) box.innerHTML = voiceMarkup(); };
  const setSpeaking = id => {
    voice.speaking = id;
    box.querySelectorAll('.voice-person').forEach(tile => {
      const on = tile.dataset.person === id;
      tile.classList.toggle('speaking', on);
      const small = tile.querySelector('small');
      if (tile.dataset.person === 'me' && voice.muted) small.textContent = '🔇 микрофон выкл.';
      else small.textContent = on ? 'говорит…' : 'в эфире';
    });
  };
  const duck = on => {
    if (!video) return;
    if (on && voice.duck) { if (video.dataset.vol === undefined) video.dataset.vol = video.volume; video.volume = Math.min(video.volume, .3); }
    else if (video.dataset.vol !== undefined) { video.volume = Number(video.dataset.vol); delete video.dataset.vol; }
  };
  const say = () => {
    if (!alive || !voice.joined) return;
    const mates = voiceMates();
    const person = mates[Math.floor(Math.random() * mates.length)];
    const pair = voicePhrases[Math.floor(Math.random() * voicePhrases.length)];
    const text = person.f ? pair[1] : pair[0];
    voice.lines.push({name:person.name, text});
    voice.lines = voice.lines.slice(-6);
    setSpeaking(person.id);
    duck(true);
    const captions = box.querySelector('#voice-captions');
    if (captions) captions.innerHTML = voice.lines.slice(-2).map(line => '<p><b>' + escape(line.name) + ':</b> ' + escape(line.text) + '</p>').join('');
    const done = () => { if (!alive) return; if (voice.speaking === person.id) setSpeaking(''); duck(false); timer = setTimeout(say, 5000 + Math.random() * 6000); };
    if (voice.sound && voice.volume > 0 && 'speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ru-RU';
      utter.volume = voice.volume / 100;
      utter.pitch = person.f ? 1.25 : .85;
      utter.rate = 1.05;
      let finished = false;
      const started = Date.now(), least = 1600 + text.length * 35;
      const end = () => { if (!finished) { finished = true; clearTimeout(hush); hush = setTimeout(done, Math.max(0, least - (Date.now() - started))); } };
      utter.onend = end; utter.onerror = end;
      hush = setTimeout(end, 4500);
      speechSynthesis.speak(utter);
    } else hush = setTimeout(done, 2200 + text.length * 40);
  };
  const listen = async () => {
    if (!navigator.mediaDevices?.getUserMedia) { voice.mic = false; return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true}});
      if (!alive) { stream.getTracks().forEach(track => track.stop()); return; }
      voice.mic = true;
      audio = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = audio.createAnalyser();
      analyser.fftSize = 512;
      audio.createMediaStreamSource(stream).connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      let loud = 0;
      const tick = () => {
        if (!alive) return;
        analyser.getByteTimeDomainData(data);
        let sum = 0; for (const v of data) sum += (v - 128) ** 2;
        const level = Math.sqrt(sum / data.length);
        loud = level > 6 && !voice.muted ? Date.now() : loud;
        const talking = Date.now() - loud < 350;
        if (talking && voice.speaking === '') setSpeaking('me');
        else if (!talking && voice.speaking === 'me') setSpeaking('');
        raf = requestAnimationFrame(tick);
      };
      tick();
    } catch { voice.mic = false; toast('Микрофон не разрешён — вы всё равно слышите друзей.'); }
  };
  const stopAll = () => {
    clearTimeout(timer); clearTimeout(hush); cancelAnimationFrame(raf);
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    stream?.getTracks().forEach(track => track.stop()); stream = null;
    audio?.close(); audio = null;
    duck(false); voice.speaking = '';
  };
  const onClick = async event => {
    const control = event.target.closest('[data-voice]');
    if (!control || control.type === 'range') return;
    const key = control.dataset.voice;
    if (key === 'join') {
      voice.joined = true; voice.mic = false; draw();
      await listen(); draw();
      toast('Вы в голосовом чате. Друзья вас слышат.');
      timer = setTimeout(say, 1500);
      changeRoom(code, room => { room.messages.push({name:profile.name || 'Гость', text:'присоединился к голосовому чату 🎧', at:Date.now()}); });
      renderRoomTools(code);
      return;
    }
    if (key === 'leave') { voice.joined = false; stopAll(); draw(); toast('Вы вышли из голосового чата.'); return; }
    if (key === 'mute') { voice.muted = !voice.muted; if (voice.muted && voice.speaking === 'me') voice.speaking = ''; draw(); toast(voice.muted ? 'Микрофон выключен' : 'Микрофон включён'); return; }
    if (key === 'duck') { voice.duck = !voice.duck; if (!voice.duck) duck(false); draw(); return; }
    if (key === 'captions') { voice.captions = !voice.captions; draw(); return; }
    if (key === 'sound') { voice.sound = !voice.sound; if (!voice.sound && 'speechSynthesis' in window) speechSynthesis.cancel(); draw(); return; }
  };
  const onInput = event => {
    if (event.target.dataset.voice !== 'volume') return;
    voice.volume = Number(event.target.value);
    event.target.nextElementSibling.textContent = voice.volume + '%';
  };
  box.addEventListener('click', onClick);
  box.addEventListener('input', onInput);
  voice.joined = false; voice.lines = []; voice.speaking = '';
  draw();
  return () => { alive = false; stopAll(); voice.joined = false; box.removeEventListener('click', onClick); box.removeEventListener('input', onInput); };
}
