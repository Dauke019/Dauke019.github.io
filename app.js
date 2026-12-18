'use strict';

const playableTitles = [
  {"id":"sintel","name":"Sintel","type":"Мультфильм","genre":"Фэнтези","year":2010,"length":"15 мин","description":"Одинокая путешественница отправляется на поиски дракона, которого когда-то спасла.","video":"0eb052d0-fd51-43e6-aa33-ecdbf77a5d40-480","license":"by/3.0"},
  {"id":"tears-of-steel","name":"Tears of Steel","type":"Фильм","genre":"Фантастика","year":2012,"length":"12 мин","description":"Команда учёных и бойцов пытается спасти Амстердам от роботов, восстановив сцену из прошлого.","video":"8533ea43-4271-4a57-9694-e9d0b35e1aa1-480","license":"by/3.0"},
  {"id":"caminandes","name":"Caminandes","type":"Сериал","genre":"Комедия","year":"2013–2016","length":"2 эпизода в каталоге","description":"Короткие приключения упрямой ламы Коро в Патагонии.","art":"caminandes-3","episodes":[{"number":2,"name":"Gran Dillama","art":"caminandes-2","video":"fb70d459-48d2-4db5-adba-813c84f9200a-480","license":"by-sa/3.0","credit":"(CC) caminandes.com"},{"number":3,"name":"Llamigos","art":"caminandes-3","video":"23f3ef79-15dc-44c5-aa45-cf92e78a4509-480","license":"by/3.0"}]},
  {"id":"big-buck-bunny","name":"Big Buck Bunny","type":"Мультфильм","genre":"Комедия","year":2008,"length":"10 мин","description":"Добродушный кролик решает проучить троих лесных забияк.","video":"bf1f3fb5-b119-4f9f-9930-8e20e892b898-480","license":"by/3.0"},
  {"id":"spring","name":"Spring","type":"Мультфильм","genre":"Фэнтези","year":2019,"length":"8 мин","description":"Девочка-пастушка и её собака встречают древних духов, от которых зависит смена сезонов.","video":"3d95fb3d-c866-42c8-9db1-fe82f48ccb95-480","license":"by/4.0"},
  {"id":"sprite-fright","name":"Sprite Fright","type":"Мультфильм","genre":"Хоррор-комедия","year":2021,"length":"11 мин","description":"Подростки встречают в лесу грибных существ и узнают, что лес умеет защищаться.","video":"a69d68a5-a0e0-4a80-9d66-49f093c97aaf-720","license":"by/4.0","credit":"Blender Studio"},
];
const titles = [...playableTitles, ...globalThis.kadrCatalog];
const categories = [
  {name:'Фильмы', type:'Фильм', key:'movies', cover:'tears-of-steel'},
  {name:'Сериалы', type:'Сериал', key:'series', cover:'caminandes'},
  {name:'Мультфильмы', type:'Мультфильм', key:'animation', cover:'sintel'},
  {name:'Аниме', type:'Аниме', key:'anime'}
];
const people = socialPeople;
const defaults = {name:'', bio:'', favorites:[], later:[], history:{}, ratings:{}, friends:['dana'], large:false, contrast:false};
const stateKey = 'kadr-profile-v2';
const roomPrefix = 'kadr-room-v2-';
const main = document.querySelector('#main');
const escape = input => String(input).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};
const store = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const previous = load('kadr-profile-v1', defaults);
let profile = {...defaults, name:previous.name, friends:previous.friends, large:previous.large, contrast:previous.contrast, ...load(stateKey, {})};
const participantId = sessionStorage.getItem('kadr-participant') || crypto.randomUUID();
sessionStorage.setItem('kadr-participant', participantId);
if (!profile.favInit) { profile.favorites = [...new Set([...(profile.favorites || []), 'imdb-0265086', 'imdb-0076759', 'imdb-0137523', 'imdb-1853728'])]; profile.favInit = 1; }
if (!profile.socialInit) { profile.friends = [...new Set([...(profile.friends || []), 'dana', 'amir', 'aliya', 'timur'])]; profile.socialInit = 1; }
const reactions = {'like':'👍', 'wow':'😮', 'heart':'❤️', 'laugh':'😂'};
let tab = 'Все';
let genre = 'Все жанры';
let resultLimit = 24;
let roomTab = 'chat';
let playerCleanup = () => {};
let toastTimer;
const typeLabel = Object.fromEntries(categories.map(category => [category.type, category.name]));

function toast(message) {
  const note = document.querySelector('#toast');
  note.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => note.textContent = '', 2700);
}

function persist() {
  store(stateKey, profile);
  document.documentElement.classList.toggle('big', profile.large);
  document.documentElement.classList.toggle('contrast', profile.contrast);
  document.querySelector('#avatar').textContent = (profile.name || 'Г')[0].toUpperCase();
}

function route() {
  const [view = 'home', id = ''] = location.hash.slice(1).split('/');
  return [view || 'home', id];
}

function go(target) {
  if (location.hash === target) render(true);
  else location.hash = target;
}

function titleFor(id) { return titles.find(title => title.id === id); }
function posterFor(title) {
  const key = title.art || title.id;
  return globalThis.kadrPosters?.[key] || title.image || 'media/' + key + '.webp';
}
function tile(title) {
  return 'style="--art:url(' + escape(posterFor(title)) + ')"';
}
function playbackFor(key) {
  const [id, number] = key.split('~');
  const title = titleFor(id);
  if (!title) return null;
  return title.episodes ? title.episodes.find(episode => episode.number === Number(number)) || title.episodes[0] : title.video ? title : null;
}
function recentTitles() {
  return [...new Set(Object.keys(profile.history).reverse().map(key => key.split('~')[0]))].map(titleFor).filter(Boolean);
}
function heading(title, description = '') {
  return '<div class="page-head"><h1 class="title">' + title + '</h1>' + (description ? '<p class="lede">' + description + '</p>' : '') + '</div>';
}
function button(label, action, value = '', variant = '') {
  return '<button type="button" class="btn ' + variant + '" data-action="' + action + '" data-value="' + value + '">' + label + '</button>';
}
function link(label, href, variant = '') {
  return '<a class="btn ' + variant + '" href="' + href + '">' + label + '</a>';
}
function grid(items) {
  if (!items.length) return '<p class="empty">Здесь пока пусто.</p>';
  return '<div class="grid">' + items.map(title =>
    '<article class="poster"><a class="poster-art" href="#title/' + title.id + '" aria-label="' + escape(title.name) + '">' +
    (title.scores?.length ? '<b class="badge">★ '+escape(title.scores[0][1].split('/')[0])+' '+escape(title.scores[0][0])+'</b>' : '')+'<img alt="" loading="lazy" decoding="async" src="' + escape(posterFor(title)) + '"><span>' +
    (playbackFor(title.id) ? '▶ В «Кадре»' : title.type) + '</span></a><h3><a href="#title/' + title.id + '">' + escape(title.name) +
    '</a></h3><p class="meta">' + escape(title.genre) + ' · ' + escape(title.year || 'Год не указан') + '</p></article>'
  ).join('') + '</div>';
}
function section(title, content, action = '') {
  return '<section><div class="section-head"><h2>' + title + '</h2>' + action + '</div>' + content + '</section>';
}
function banner(title, home) {
  return '<section class="hero"><div class="hero-art art" ' + tile(title) + ' aria-hidden="true"></div><div class="hero-copy"><div class="eyebrow">' +
    (home ? 'На вечер' : title.type + ' · ' + title.genre) + '</div><h1>' + title.name + '</h1><p class="meta">' + title.year + ' &nbsp;·&nbsp; ' + title.length + '</p><p>' + title.description +
    '</p><div class="actions">' + link(title.episodes ? 'Выбрать эпизод' : '▶ Смотреть', (title.episodes ? '#episodes/' : '#watch/') + title.id, 'primary') + button('Смотреть вместе', 'create-room', title.id, 'subtle') +
    (home ? link('О фильме', '#title/' + title.id, 'subtle') : '') + '</div></div></section>';
}
function pick(i=0){
  const picks=[0,51,101,3,98].map(n=>globalThis.kadrCatalog[n]),t=picks[i];
  return `<section class="premiere wide spotlight"><img class="scene" src="${t.still}" alt=""><div class="feature">
  <div class="eyebrow">Выбор редакции &nbsp; / &nbsp; 0${i+1} из 05</div><h1>${escape(t.name)}</h1>
  <div class="original">★ ${t.scores[0][1]} IMDb · ${t.genre} · ${t.year}</div>
  <p>${escape(t.description)}</p><div class="actions">${button('▶ Трейлер','trailer',t.id,'primary')}${link('Подробнее','#title/'+t.id,'subtle')}</div>
  <div class="picks">${picks.map((x,j)=>`<button aria-label="${escape(x.name)}" aria-pressed="${i===j}" data-action="pick" data-value="${j}"></button>`).join('')}</div></div></section>`;
}
function home() {
  const recent = recentTitles();
  return '<div id="pick">'+pick()+'</div><dialog id="trailer" aria-label="Видеоплеер"></dialog><div class="joinbar"><div><h3>Смотрим вместе?</h3>'+link('Создать комнату','#rooms','subtle')+'</div>'+joinForm('home-code')+'</div>' +
      activeRooms() + section('Каталог', categoryCards(), '<a class="link" href="#catalog">Все ' + titles.length + ' названий →</a>') +
    section('Смотреть вместе в «Кадре»', grid(playableTitles)) +
    categories.map(category => section(category.name, grid(titles.filter(title => title.type === category.type).slice(0,6)), '<a class="link" href="#catalog/' + category.key + '">Все ' + titles.filter(title => title.type === category.type).length + ' →</a>')).join('') +
    (recent.length ? section('Продолжить просмотр', grid(recent.slice(0, 6))) : '');
}
function categoryCards() {
  return '<div class="category-grid">' + categories.map(category => {
    const title = titleFor(category.cover) || titles.find(item => item.type === category.type);
    return '<a class="category-card" href="#catalog/' + category.key + '"><div class="art" ' + tile(title) +
      ' aria-hidden="true"></div><strong>' + category.name + '</strong><span>' + titles.filter(item => item.type === category.type).length +
      ' в каталоге</span></a>';
  }).join('') + '</div>';
}
function catalog(search = false) {
  const filters = ['Все', ...Object.values(typeLabel)];
  return '<div class="catalog-header">' + heading(search ? 'Поиск' : 'Каталог') +
    '<div class="searchbar"><label for="query">Название, актёр, жанр или год</label><input id="query" type="search" placeholder="Например, фантастика" autocomplete="off"></div>' +
    '<div class="catalog-tabs" aria-label="Категории">' + filters.map(value => '<button class="chip" data-action="type" data-value="' + value + '" aria-pressed="' + (tab === value) + '">' + value + '</button>').join('') + '</div>' +
    '<div class="catalog-filters"><select id="genre" aria-label="Жанр"></select><label class="check"><input type="checkbox" id="open-video"> Доступно в «Кадре»</label></div></div>' +
    '<p class="meta" id="result-count" aria-live="polite"></p><div id="results"></div>';
}
function updateGenres() {
  const select = document.querySelector('#genre');
  if (!select) return;
  const types = titles.filter(title => tab === 'Все' || tab === typeLabel[title.type]);
  const options = ['Все жанры', ...new Set(types.map(title => title.genre))];
  if (!options.includes(genre)) genre = 'Все жанры';
  select.innerHTML = options.map(value => '<option' + (genre === value ? ' selected' : '') + '>' + escape(value) + '</option>').join('');
}
function updateResults() {
  const field = document.querySelector('#query');
  if (!field) return;
  const q = field.value.trim().toLocaleLowerCase('ru');
  const inKadr = document.querySelector('#open-video').checked;
  const items = titles.filter(title => (tab === 'Все' || tab === typeLabel[title.type]) && (!inKadr || playbackFor(title.id)) &&
    (genre === 'Все жанры' || title.genre === genre) &&
    [title.name, title.original, title.alias, title.cast, title.maker, title.genre, title.type, title.year, ...(title.info?.cast||[]), title.info?.director, title.info?.writers].filter(Boolean).join(' ').toLocaleLowerCase('ru').includes(q));
  document.querySelector('#result-count').textContent = 'Найдено: ' + items.length;
  const limit = tab === 'Все' ? resultLimit : Math.max(resultLimit, 50);
  document.querySelector('#results').innerHTML = items.length ? grid(items.slice(0,limit)) +
    (items.length > limit ? '<div class="actions">' + button('Показать ещё', 'load-more') + '</div>' : '') :
    '<p class="empty">Ничего не нашли. Попробуйте другой запрос или сбросьте фильтры.</p>' + button('Сбросить фильтры', 'reset-filters');
}
function outbound(url, label, cls='link') {
  return `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer" class="${cls}">${escape(label)} ↗</a>`;
}
function trailerSearch(t) {
  return 'https://www.youtube.com/results?search_query='+encodeURIComponent([t.original||t.name,t.year,'official trailer'].join(' '));
}
function showTrailer(t) {
  const dialog=document.querySelector('#trailer');
  const clip=playbackFor(t.id);
  const file=clip?'https://video.blender.org/object-storage/web_videos/'+clip.video+'.mp4#t=0,30':t.preview;
  const youtube=t.yt && 'https://www.youtube.com/watch?v='+t.yt;
  dialog.innerHTML=`<div class="row"><strong>${escape(t.name)} · ${clip?'Первые 30 секунд':'Трейлер'}</strong>${button('Закрыть ×','close-video')}</div>
    ${file?`<video class="video" src="${escape(file)}" autoplay controls playsinline></video>`:`<iframe class="video" title="Трейлер" src="https://www.youtube-nocookie.com/embed/${t.yt}?autoplay=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`}
    <div class="row"><small role="status">${clip?'Blender Studio':file?'Apple TV':'YouTube'}</small>
    ${clip?link('К просмотру',t.episodes?'#episodes/'+t.id:'#watch/'+t.id):outbound(youtube||trailerSearch(t),youtube?'Открыть на YouTube':'Найти на YouTube')}</div>`;
  const v=dialog.querySelector('video');
  if(v){const status=dialog.querySelector('small');v.onerror=()=>status.textContent='Видео недоступно. Проверьте подключение.';}
  dialog.onclose=()=>dialog.replaceChildren();
  dialog.showModal();
}
const reviewKey=id=>'kadr-reviews-'+id;
function reviews(id){
  const list=load(reviewKey(id),[]);
  return `<h2>Комментарии <small>${list.length}</small></h2><p class="meta">Сохраняются в этом браузере</p>
  <form data-form="review" data-id="${id}"><textarea required maxlength="1000" name="review" aria-label="Комментарий" placeholder="Что запомнилось больше всего?" rows="3"></textarea>
  <div class="row"><label class="check"><input type="checkbox" name="spoiler"> Есть спойлер</label><button class="btn primary">Отправить</button></div></form>
  ${list.map(r=>`<article class="comment"><div class="person"><span class="avatar">${escape(r.name[0])}</span><b>${escape(r.name)}</b><small>${new Date(r.time).toLocaleDateString('ru-RU')} ${r.rating?' · ★ '+r.rating+'/5':''}</small>${button('Удалить','remove-review',r.time)}</div>${r.spoiler?'<details><summary>Показать спойлер</summary>':''}<p>${escape(r.text)}</p>${r.spoiler?'</details>':''}</article>`).join('')}`;
}
function details(t) {
  const {id, scores=[]}=t, open=playbackFor(id), selected=profile.ratings[id]||0;
  const related=titles.filter(x=>x.id!==id && x.type===t.type).sort((a,b)=>Number(b.genre===t.genre)-Number(a.genre===t.genre));
  const rate=scores.map(([name,score,url])=>`<a class="score" href="${escape(url)}" target="_blank" rel="noopener"><b>${escape(score)}</b><small>${escape(name)} ↗</small></a>`).join('');
  const x=t.info||{}, cast=x.cast||(t.cast?t.cast.split(', '):[]);
  const info=[[t.type==='Аниме'?'Студия':'Режиссёр',t.type==='Аниме'?t.maker:(x.director||t.maker)],['Год',t.year],['Страна',x.country],['Длительность',t.length],['Жанры',x.genres||t.genre],['Возраст',x.age],['Сценарий',x.writers],['Основано на',x.based&&'«'+x.based+'»'],['Награды',x.awards]]
    .filter(pair=>pair[1]).map(([k,v])=>`<div${['Сценарий','Основано на','Награды'].includes(k)?' class="wide"':''}><dt>${k}</dt><dd>${escape(v)}</dd></div>`).join('')+
    (cast.length?`<div class="wide"><dt>${t.type==='Аниме'?'Озвучивание':'В ролях'}</dt><dd><ul class="cast">${cast.map(n=>`<li>${escape(n)}</li>`).join('')}</ul></dd></div>`:'');
  const credits=[x.director&&t.type!=='Аниме'?'Режиссёр: '+x.director.split(', ')[0]:'',cast.length?'В ролях: '+cast.slice(0,3).join(', '):''].filter(Boolean).join('  ·  ');
  const oscar=x.awards&&/«Оскар/.test(x.awards.split(' · ')[0])&&!/номинац/.test(x.awards.split(' · ')[0])?x.awards.split(' · ')[0]:'';
  return `<a class="crumb link" href="#catalog/${categories.find(c=>c.type===t.type).key}">← ${typeLabel[t.type]}</a>
  <section class="premiere ${t.still||open?'wide':''}">
    <img class="scene" alt="" src="${escape(t.still||posterFor(t))}">
    <div class="feature"><div class="eyebrow">${[t.type,t.year,t.genre,t.length].filter(Boolean).map(escape).join(' · ')}</div>
    <h1>${escape(t.name)}</h1>${t.original?`<div class="original">${escape(t.original)}</div>`:''}
    <p>${escape(t.description)}</p>${credits?`<p class="credits">${escape(credits)}</p>`:''}${oscar?`<p class="award">🏆 ${escape(oscar)}</p>`:''}<div class="actions">
    ${open?link(t.episodes?'Эпизоды':'▶ Смотреть',(t.episodes?'#episodes/':'#watch/')+id,'primary')+button('Смотреть вместе','create-room',id):''}
    ${open||t.yt||t.preview?button(open?'Первые 30 секунд':'▶ Смотреть трейлер','trailer',id,open?'subtle':'primary'):outbound(trailerSearch(t),'Найти трейлер','btn')}
    ${button(profile.favorites.includes(id)?'♥ В любимых':'♡ В любимые','favorite',id,'subtle')}
    ${button(profile.later.includes(id)?'✓ В списке':'+ Смотреть позже','later',id,'subtle')}
    ${link('↗ Другу','#share/'+id,'subtle')}</div></div>
    ${!open&&!t.still?`<img class="vertical" alt="" src="${escape(posterFor(t))}">`:''}</section>
    <dialog id="trailer" aria-label="Видеоплеер"></dialog>
    <div class="ratings"><div class="scores">${rate}</div><div class="mine"><small>Ваша оценка</small><div>${[1,2,3,4,5].map(n=>`<button aria-label="${n} из 5" aria-pressed="${n===selected}" class="star ${n<=selected?'lit':''}" data-action="rate" data-value="${id}:${n}">★</button>`).join('')}</div></div></div>
    ${friendsForTitle(id)}
    <div class="layout film-info"><section class="panel" id="discussion">${reviews(id)}</section>
    <aside class="panel"><h2>Подробности</h2><dl>${info}<div class="wide"><dt>Источник</dt><dd>${open?outbound('https://studio.blender.org/projects/'+(t.art||id)+'/','Blender Studio'):outbound(t.source,'Открыть на '+t.provider)}</dd></div></dl>
    ${open?'':`<p class="meta">Здесь доступен трейлер. Полная версия зависит от сервиса и региона.</p>`}
    ${scores.length?`<small>Снимок рейтингов · 18.12.2026. ${scores.some(s=>s[0].startsWith('RT'))?'RT — доля положительных оценок на Rotten Tomatoes.':''}</small>`:''}</aside></div>`+
    section('Похожие по настроению',grid(related.slice(0,6)));
}

function episodes(title) {
  if (!title.episodes) return details(title);
  return '<a class="crumb link" href="#title/' + title.id + '">← К карточке</a>' + heading('Эпизоды · ' + title.name) + '<section class="panel">' +
    title.episodes.map(episode => '<div class="row"><div><h3>' + episode.name + '</h3><p class="meta">Эпизод ' + episode.number + '</p></div>' + link('▶ Смотреть', '#watch/' + title.id + '~' + episode.number) + '</div>').join('') + '</section>';
}
function library(view) {
  const names = {favorites:'Любимые', later:'Смотреть позже', history:'История просмотров'};
  const items = view === 'history' ? recentTitles() : profile[view].map(titleFor).filter(Boolean);
  return '<a class="crumb link" href="#profile">← Профиль</a>' + heading(names[view]) + grid(items);
}
function account(edit = false) {
  return heading(edit ? 'Настройки профиля' : 'Создать профиль', 'Имя отображается в комнатах просмотра и в чате.') +
    '<section class="panel"><form class="form" data-form="profile"><label for="name">Имя</label><input id="name" name="name" maxlength="32" required placeholder="Например, Даурен" value="' + escape(profile.name) + '"><label for="bio">О себе</label><input id="bio" name="bio" maxlength="140" placeholder="Например, люблю фантастику и аниме" value="' + escape(profile.bio || '') + '"><small>Профиль сохраняется в этом браузере.</small><button class="btn primary">Сохранить профиль</button></form></section>';
}
function profilePage() {
  return '<div class="me-head">' + ava(null, 'xl') + heading(profile.name ? escape(profile.name) : 'Ваш профиль', profile.bio ? escape(profile.bio) : 'Любимые фильмы, оценки, друзья и посты.') + '</div>' + myProfileExtras() +
    '<div class="actions">' + link(profile.name ? 'Редактировать профиль' : 'Создать профиль', profile.name ? '#account' : '#signup', 'primary') +
    link('Любимые · ' + profile.favorites.length, '#favorites') + link('Смотреть позже · ' + profile.later.length, '#later') +
    link('История · ' + Object.keys(profile.history).length, '#history') + link('Лента', '#feed') + link('Доступность', '#settings') + '</div>' +
    section('Любимые', grid(profile.favorites.map(titleFor).filter(Boolean)));
}
function friends() {
  return heading('Друзья', 'Добавьте друзей, чтобы отыскать их при приглашении в комнату.') +
    '<section class="panel"><label for="friend-query">Поиск по имени</label><input id="friend-query" type="search" placeholder="Например, Амир"><div id="friend-list"></div></section>';
}
function updateFriends() {
  const input = document.querySelector('#friend-query');
  if (!input) return;
  const list = people.filter(person => person.name.toLocaleLowerCase('ru').includes(input.value.trim().toLocaleLowerCase('ru')));
  document.querySelector('#friend-list').innerHTML = list.map(person => '<div class="row"><div class="person"><span class="avatar">' + person.name[0] +
    '</span><div><h3>' + person.name + '</h3><p class="meta">' + person.taste + '</p></div></div>' +
    button(profile.friends.includes(person.id) ? 'Удалить из друзей' : '+ Добавить', 'friend', person.id) + '</div>').join('') ||
    '<p class="empty">По этому имени никого нет.</p>';
}
function roomsPage() {
  return heading('Смотреть вместе', 'Выберите фильм, создайте комнату и отправьте код другу.') +
    '<div class="layout"><section class="panel"><h2>Создать комнату</h2><form class="form room-form" data-form="room"><label for="room-name">Название комнаты</label><input id="room-name" name="name" maxlength="40" placeholder="Например, кино в пятницу"><label for="room-title">Что смотрим?</label><select id="room-title" name="title">' +
    mediaOptions() + '</select><label class="check"><input type="checkbox" name="listed"> Показать в списке комнат этого браузера</label><button class="btn primary">Создать комнату</button></form></section>' +
    '<section class="panel"><h2>Войти по коду</h2>' + joinForm('room-code') + '</section></div>' + activeRooms(true);
}
function joinForm(id) {
  return '<form class="form room-form" data-form="join"><label for="' + id + '">Код комнаты</label><div class="inline"><input id="' + id + '" name="code" maxlength="6" autocomplete="off" autocapitalize="characters" required placeholder="6 символов"><button class="btn primary">Войти</button></div></form>';
}
function mediaOptions(exclude = '') {
  return playableTitles.flatMap(title => title.episodes
    ? title.episodes.map(episode => [title.id + '~' + episode.number, title.name + ' · ' + episode.name])
    : [[title.id, title.name]]
  ).filter(([key]) => key !== exclude).map(([key, name]) => '<option value="' + key + '">' + name + '</option>').join('');
}
function activeRooms(includePrivate = false) {
  const items = Object.keys(localStorage).filter(key => key.startsWith(roomPrefix)).map(key => {
    const code = key.slice(roomPrefix.length);
    return [code, readRoom(code)];
  }).filter(([,room]) => room && (room.listed || (includePrivate && room.host === participantId)))
    .sort((a,b) => b[1].created - a[1].created).slice(0,6);
  if (!items.length && !includePrivate) return '';
  return section(includePrivate ? 'Доступные комнаты' : 'Комнаты киноклуба',
    items.length ? '<div class="room-grid">' + items.map(([code, room]) => {
      const media = playbackFor(room.title);
      return '<article class="room-tile"><div class="art" ' + tile(media) + '></div><div><h3>' + escape(room.name) + '</h3><p class="meta">' + escape(media.name) + ' · ' + (room.listed ? 'В списке' : 'По коду') + '</p>' + link('Войти', '#room/' + code) + '</div></article>';
    }).join('') + '</div>' : '<p class="empty">Создайте первую комнату. Она появится здесь.</p>');
}
function readRoom(code) {
  if (!/^[A-Z2-9]{6}$/.test(code)) return null;
  const saved = load(roomPrefix + code, null);
  return saved && playbackFor(saved.title) ? {name:'Киновечер', listed:false, created:0, queue:[], bookmarks:[], reactions:[], host:'', ...saved} : null;
}
function changeRoom(code, mutate) {
  const room = readRoom(code);
  if (!room) return null;
  mutate(room);
  store(roomPrefix + code, room);
  return room;
}
function addRoom(key, options = {}) {
  const media = playbackFor(key);
  if (!media) return;
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const code = [...bytes].map(byte => alphabet[byte % alphabet.length]).join('');
  store(roomPrefix + code, {title:key, name:options.name || media.name, listed:Boolean(options.listed), created:Date.now(), host:participantId, invited:[], messages:[], playback:null, queue:[], bookmarks:[], reactions:[]});
  roomTab = 'chat';
  if (!options.stay) go('#room/' + code);
  return code;
}
function videoMarkup(media) {
  const source = 'https://studio.blender.org/projects/' + (media.art || media.id) + '/';
  return '<video id="player" class="video" controls playsinline preload="metadata" poster="' + escape(posterFor(media)) + '" src="https://video.blender.org/object-storage/web_videos/' + media.video + '.mp4"></video>' +
    '<p class="meta">' + (media.credit || 'Blender Foundation') + ' · <a class="link" href="https://creativecommons.org/licenses/' + media.license + '/" target="_blank" rel="noopener">Лицензия Creative Commons</a> · <a class="link" href="' + source + '" target="_blank" rel="noopener">Страница фильма</a></p>';
}
function roomPage(code) {
  const room = readRoom(code);
  const media = room && playbackFor(room.title);
  if (!media) return heading('Комната не найдена', 'Проверьте код. В демо комнаты доступны во вкладках одного браузера.') + link('К комнатам', '#rooms');
  return '<a class="crumb link" href="#rooms">← Комнаты</a><div class="room-heading"><div><span class="eyebrow">' + (room.listed ? 'Комната в списке' : 'Комната по коду') +
    '</span><h1 class="title">' + escape(room.name) + '</h1><p class="meta">Сейчас смотрим · ' + escape(media.name) + '</p></div><div class="actions"><span class="roomcode">' + code + '</span>' +
    button('Копировать', 'copy', code) + link('Пригласить', '#invite/' + code, 'primary') + '</div></div>' +
    '<div class="watch-layout"><section class="panel player-panel">' + videoMarkup(media) +
    '<div class="reaction-bar"><div class="card-actions" aria-label="Быстрые реакции">' + Object.entries(reactions).map(([key, emoji]) =>
      '<button type="button" class="chip" data-action="reaction" data-value="' + key + '" aria-label="' + ({like:'Нравится',wow:'Удивление',heart:'Сердце',laugh:'Смех'}[key]) + '">' + emoji + '</button>'
    ).join('') + '</div>' + button('☆ Отметить момент', 'bookmark') + '</div><div id="reaction-status" class="meta" aria-live="polite"></div>' +
    '<section id="voice" class="voice" aria-label="Голосовой чат"></section>' +
    '</section>' +
    '<section class="panel room-panel"><div class="room-tabs" aria-label="Панель комнаты">' +
    [['chat','Чат'],['queue','Очередь'],['moments','Моменты']].map(([key,label]) =>
      '<button type="button" class="chip" data-action="room-tab" data-value="' + key + '" aria-pressed="' + (roomTab === key) + '">' + label + '</button>'
    ).join('') + '</div><div id="room-tools"></div></section></div>';
}
function invitePage(code) {
  const room = readRoom(code);
  if (!room) return roomPage(code);
  return '<a class="crumb link" href="#room/' + code + '">← В комнату</a>' + heading('Пригласить друзей', 'Поделитесь кодом комнаты или добавьте друга в список приглашённых.') +
    '<section class="panel"><div class="actions"><span class="roomcode">' + escape(code) + '</span>' + button('Скопировать код', 'copy', code) +
    '</div>' + people.filter(person => profile.friends.includes(person.id)).map(person =>
      '<div class="row"><div class="person"><span class="avatar">' + person.name[0] + '</span><h3>' + person.name + '</h3></div>' +
      (room.invited.includes(person.id) ? '<span class="meta">В списке приглашённых</span>' : button('Пригласить', 'invite', code + ':' + person.id)) + '</div>'
    ).join('') + '</section>';
}
function watch(title, id) {
  const media = playbackFor(id);
  const key = media.number ? title.id + '~' + media.number : id;
  return '<a class="crumb link" href="#title/' + title.id + '">← К карточке</a>' + heading(title.name, media.number ? 'Эпизод ' + media.number + ' · ' + media.name : title.genre) +
    '<section class="panel">' + videoMarkup(media) + '<div class="actions">' + button('Смотреть вместе', 'create-room', key) + '</div></section>';
}
function settings() {
  return heading('Доступность', 'Настройки применяются ко всем страницам.') +
    '<section class="panel"><label class="row"><span><strong>Крупный текст</strong><p class="meta">Увеличивает размер текста и подписей.</p></span><input type="checkbox" id="large"' + (profile.large ? ' checked' : '') +
    '></label><label class="row"><span><strong>Повышенный контраст</strong><p class="meta">Усиливает контраст текста и границ.</p></span><input type="checkbox" id="contrast"' + (profile.contrast ? ' checked' : '') + '></label></section>';
}
function timeLabel(seconds) {
  const time = Math.max(0, Math.floor(seconds));
  return Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0');
}
function renderRoomTools(code) {
  const room = readRoom(code);
  const panel = document.querySelector('#room-tools');
  if (!panel || !room) return;
  if (roomTab === 'chat') {
    if (!panel.querySelector('#chat')) {
      panel.innerHTML = '<div class="chat" id="chat" aria-live="polite"></div><form class="form" data-form="chat" data-code="' + code +
        '"><div class="inline"><input aria-label="Сообщение" name="message" placeholder="Написать в чат" maxlength="120" required><button class="btn primary">Отправить</button></div>' +
        '<label class="check"><input type="checkbox" name="spoiler"> Скрыть как спойлер</label></form>';
    }
    const chat = panel.querySelector('#chat');
    const revealed = new Set([...chat.querySelectorAll('details[open]')].map(item => item.dataset.message));
    chat.innerHTML = room.messages.length ? room.messages.map((message, index) => {
      const key = String(message.at || index);
      const body = message.spoiler
        ? '<details data-message="' + key + '"' + (revealed.has(key) ? ' open' : '') + '><summary>Спойлер · раскрыть</summary><p>' + escape(message.text) + '</p></details>'
        : '<p>' + escape(message.text) + '</p>';
      return '<article class="message"><b>' + escape(message.name) + '</b>' + body + '</article>';
    }).join('') : '<p class="meta">Сообщений пока нет. Напишите друзьям.</p>';
    chat.scrollTop = chat.scrollHeight;
  } else if (roomTab === 'queue') {
    const top = [...room.queue].sort((a,b) => b.voters.length - a.voters.length);
    const options = mediaOptions(room.title);
    panel.innerHTML = '<p class="meta">Предложите фильм. Ведущий запускает вариант с наибольшим числом голосов.</p>' +
      '<form class="form" data-form="queue"><label for="queue-title">Что посмотрим дальше?</label><select id="queue-title" name="title">' + options +
      '</select><button class="btn">Добавить в очередь</button></form><div class="queue-list">' +
      (top.length ? top.map(item => '<div class="row"><h3>' + escape(playbackFor(item.key).name) + '</h3>' +
        button((item.voters.includes(participantId) ? '✓ Голос' : '↑ Голос') + ' · ' + item.voters.length, 'vote', item.key) + '</div>').join('') : '<p class="empty">Очередь пока пуста.</p>') +
      '</div>' + (top.length && room.host === participantId ? button('Включить следующий', 'play-next', '', 'primary') : '');
  } else {
    const marks = room.bookmarks.filter(mark => mark.title === room.title);
    panel.innerHTML = '<p class="meta">Сохранённые моменты этого фильма.</p>' + (marks.length ? marks.map(mark =>
      '<div class="row"><div><h3>' + timeLabel(mark.time) + '</h3><p class="meta">' + escape(mark.name) + '</p></div>' +
      button('Перейти', 'seek-bookmark', String(mark.time)) + '</div>'
    ).join('') : '<p class="empty">Нажмите «Отметить момент» под плеером.</p>');
  }
  const status = document.querySelector('#reaction-status');
  const last = room.reactions.at(-1);
  status.textContent = last ? (reactions[last.type] || '') + ' · ' + last.name + ' · ' + timeLabel(last.time) : '';
}
function wirePlayer(view, id) {
  const video = document.querySelector('#player');
  if (!video) return;
  const titleId = view === 'room' ? readRoom(id)?.title : id;
  let lastSaved = 0;
  const record = () => {
    if (!titleId || !video.currentTime || Math.abs(lastSaved - video.currentTime) < 3) return;
    lastSaved = video.currentTime;
    profile.history[titleId] = lastSaved;
    persist();
  };
  video.addEventListener('timeupdate', record);
  const showError = () => toast('Видео не загрузилось. Откройте официальную страницу фильма под плеером.');
  video.addEventListener('error', showError);
  if (view !== 'room') {
    video.addEventListener('loadedmetadata', () => { video.currentTime = Math.min(profile.history[titleId] || 0, Math.max(0, video.duration - 1)); });
    return;
  }
  let ignoreUntil = 0;
  const update = () => {
    if (Date.now() < ignoreUntil) return;
    changeRoom(id, room => { room.playback = {time:video.currentTime, paused:video.paused, at:Date.now()}; });
  };
  const sync = () => {
    const playback = readRoom(id)?.playback;
    if (!playback || !Number.isFinite(video.duration)) return;
    ignoreUntil = Date.now() + 700;
    const time = playback.time + (playback.paused ? 0 : (Date.now() - playback.at) / 1000);
    if (Math.abs(video.currentTime - time) > 1) video.currentTime = Math.max(0, Math.min(video.duration, time));
    if (playback.paused) video.pause();
    else video.play().catch(() => toast('Нажмите Play, чтобы синхронизировать просмотр.'));
  };
  ['play','pause','seeked'].forEach(event => video.addEventListener(event, update));
  video.addEventListener('loadedmetadata', sync);
  const remote = event => {
    if (event.key !== roomPrefix + id) return;
    const old = JSON.parse(event.oldValue || '{}');
    const current = readRoom(id);
    if (current?.title !== old.title) { render(); return; }
    const panelKeys = ['messages','queue','bookmarks','reactions'];
    if (panelKeys.some(key => JSON.stringify(current?.[key]) !== JSON.stringify(old[key]))) renderRoomTools(id);
    if (current?.playback?.at !== old.playback?.at) sync();
  };
  window.addEventListener('storage', remote);
  const stopVoice = wireVoice(id, video);
  playerCleanup = () => { window.removeEventListener('storage', remote); stopVoice(); };
  renderRoomTools(id);
}
function render(focus = false) {
  playerCleanup();
  playerCleanup = () => {};
  persist();
  const [view, id] = route();
  if (view === 'catalog') {
    tab = categories.find(category => category.key === id)?.name || 'Все';
    if (focus) { genre = 'Все жанры'; resultLimit = 24; }
  }
  if (view === 'search' && focus) { tab = 'Все'; genre = 'Все жанры'; resultLimit = 24; }
  const title = titleFor(id.split('~')[0]);
  const pages = {
    home, catalog, search:() => catalog(true), title:() => title && details(title),
    episodes:() => title && episodes(title), profile:profilePage, signup:account, account:() => account(true),
    friends:friendsPage, feed:feedPage, user:() => userPage(id), chats:chatsPage, chat:() => chatPage(id), share:() => sharePage(id),
    rooms:roomsPage, room:() => roomPage(id), invite:() => /^[A-Z2-9]{6}$/.test(id) && invitePage(id),
    watch:() => title && playbackFor(id) && watch(title, id), settings, favorites:() => library('favorites'), later:() => library('later'), history:() => library('history')
  };
  main.innerHTML = pages[view]?.() || heading('Страница не найдена') + link('На главную', '#home');
  document.querySelectorAll('.header nav a').forEach(item => {
    if (item.hash === '#' + ({user:'friends', chat:'chats', share:'feed'}[view] || view)) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
  updateGenres();
  updateResults();
  updateFriendList();
  updateChatBadge();
  if (view === 'chat') wireChat(id);
  wirePlayer(view, id);
  if (focus) { window.scrollTo(0, 0); main.focus({preventScroll:true}); }
}
function toggleList(list, id, success, removed) {
  const wasPresent = list.includes(id);
  if (wasPresent) list.splice(list.indexOf(id), 1);
  else list.push(id);
  persist();
  if(route()[0]==='title'){
    const fav=list===profile.favorites;
    const btn=main.querySelector(fav?'[data-action=favorite]':'[data-action=later]');
    btn.textContent=fav?(wasPresent?'♡ В любимые':'♥ В любимых'):(wasPresent?'+ Смотреть позже':'✓ В списке');
  }else render();
  toast(wasPresent ? removed : success);
}
main.addEventListener('click', async event => {
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const {action, value} = control.dataset;
  const [currentView, roomCode] = route();
  if (socialClick(action, value, control)) return;
  switch (action) {
    case 'trailer': showTrailer(titleFor(value)); break;
    case 'close-video': document.querySelector('#trailer').close(); break;
    case 'remove-review': {
      const key=reviewKey(roomCode);
      const list=load(key,[]);
      const idx=list.findIndex(r=>r.time===Number(value));
      if(idx<0) break;
      list.splice(idx,1);store(key,list);
      control.closest('article').remove();
      main.querySelector('#discussion h2 small').textContent=list.length;
      toast('Комментарий удалён'); break;
    }
    case 'pick': main.querySelector('#pick').innerHTML=pick(Number(value)); break;
    case 'type':
      tab = value;
      resultLimit = 24;
      main.querySelectorAll('[data-action=type]').forEach(item => item.setAttribute('aria-pressed', item.dataset.value === tab));
      updateGenres();
      updateResults();
      break;
    case 'load-more':
      resultLimit += 24; updateResults(); break;
    case 'reset-filters':
      tab = 'Все'; genre = 'Все жанры'; render(); document.querySelector('#query').focus(); break;
    case 'favorite': toggleList(profile.favorites, value, 'Добавлено в любимые', 'Убрано из любимых'); break;
    case 'later': toggleList(profile.later, value, 'Добавлено в очередь', 'Убрано из очереди'); break;
    case 'friend': toggleList(profile.friends, value, 'Друг добавлен', 'Друг удалён'); break;
    case 'rate': {
      const [title, score] = value.split(':');
      const next=profile.ratings[title]===Number(score)?0:Number(score);
      if(next)profile.ratings[title]=next;else delete profile.ratings[title];
      persist();
      main.querySelectorAll('.star').forEach((star,i)=>{star.classList.toggle('lit',i<next);star.setAttribute('aria-pressed',String(i+1===next))});
      toast(next?'Оценка сохранена':'Оценка снята'); break;
    }
    case 'create-room': addRoom(value); break;
    case 'room-tab':
      roomTab = value;
      main.querySelectorAll('[data-action=room-tab]').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.value === value)));
      renderRoomTools(roomCode);
      break;
    case 'reaction': {
      const video = document.querySelector('#player');
      if (currentView !== 'room' || !video || !reactions[value]) return;
      changeRoom(roomCode, room => {
        room.reactions = [...room.reactions, {type:value, name:profile.name || 'Гость', time:video.currentTime}].slice(-35);
      });
      renderRoomTools(roomCode);
      break;
    }
    case 'bookmark': {
      const video = document.querySelector('#player');
      if (currentView !== 'room' || !video) return;
      const time = Math.floor(video.currentTime);
      changeRoom(roomCode, room => {
        if (!room.bookmarks.some(mark => mark.time === time && mark.title === room.title)) {
          room.bookmarks = [...room.bookmarks, {time, name:profile.name || 'Гость', title:room.title}].slice(-50);
        }
      });
      if (roomTab === 'moments') renderRoomTools(roomCode);
      toast('Момент отмечен · ' + timeLabel(time));
      break;
    }
    case 'seek-bookmark': {
      const video = document.querySelector('#player');
      if (video && Number.isFinite(video.duration)) video.currentTime = Math.min(Number(value), video.duration);
      break;
    }
    case 'vote':
      changeRoom(roomCode, room => {
        const item = room.queue.find(candidate => candidate.key === value);
        if (item) item.voters = item.voters.includes(participantId)
          ? item.voters.filter(voter => voter !== participantId) : [...item.voters, participantId];
      });
      renderRoomTools(roomCode);
      break;
    case 'play-next': {
      const room = readRoom(roomCode);
      if (!room || room.host !== participantId || !room.queue.length) return;
      changeRoom(roomCode, updated => {
        const next = [...updated.queue].sort((a,b) => b.voters.length - a.voters.length)[0];
        updated.title = next.key;
        updated.queue = updated.queue.filter(item => item.key !== next.key);
        updated.playback = null;
      });
      render();
      toast('Следующий фильм открыт');
      break;
    }
    case 'copy':
      try { await navigator.clipboard.writeText(value); toast('Код скопирован'); }
      catch { toast('Код комнаты: ' + value); }
      break;
    case 'invite': {
      const [code, person] = value.split(':');
      changeRoom(code, room => { if (!room.invited.includes(person)) room.invited.push(person); });
      render(); toast('Друг добавлен в список приглашённых'); break;
    }
  }
});
main.addEventListener('input', event => {
  if (event.target.id === 'query') { resultLimit = 24; updateResults(); }
  if (event.target.id === 'friend-query') updateFriendList();
});
main.addEventListener('change', event => {
  if (event.target.id === 'genre') { genre = event.target.value; updateResults(); }
  if (event.target.id === 'open-video') updateResults();
  if (['large','contrast'].includes(event.target.id)) { profile[event.target.id] = event.target.checked; persist(); }
});
main.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  const input = new FormData(form);
  if (socialSubmit(form.dataset.form, form, input)) return;
  switch (form.dataset.form) {
    case 'review': {
      const text=String(input.get('review')).trim();
      if(!text){toast('Введите комментарий');return;}
      const id=form.dataset.id, key=reviewKey(id);
      const entry={time:Date.now(),name:profile.name||'Гость',rating:profile.ratings[id],text,spoiler:input.has('spoiler')};
      store(key,[entry,...load(key,[])]);
      document.querySelector('#discussion').innerHTML=reviews(id);
      toast('Комментарий добавлен');break;
    }
    case 'profile': {
      const name = String(input.get('name')).trim();
      if (!name) { toast('Введите имя.'); return; }
      profile.name = name; profile.bio = String(input.get('bio') || '').trim().slice(0, 140); persist(); go('#profile'); toast('Профиль сохранён'); break;
    }
    case 'room':
      addRoom(String(input.get('title')), {name:String(input.get('name') || '').trim().slice(0, 40), listed:input.has('listed')});
      break;
    case 'join': {
      const code = String(input.get('code')).trim().toUpperCase();
      if (readRoom(code)) { roomTab = 'chat'; go('#room/' + code); }
      else toast('Комната с таким кодом не найдена.');
      break;
    }
    case 'chat': {
      const message = String(input.get('message')).trim().slice(0, 120);
      if (!message) return;
      changeRoom(form.dataset.code, room => {
        room.messages.push({name:profile.name || 'Гость', text:message, at:Date.now(), spoiler:input.has('spoiler')});
        room.messages = room.messages.slice(-50);
      });
      form.reset(); renderRoomTools(form.dataset.code); break;
    }
    case 'queue': {
      const [view, code] = route();
      const key = String(input.get('title'));
      if (view !== 'room' || !playbackFor(key)) return;
      const current = readRoom(code);
      if (!current || current.title === key || current.queue.some(item => item.key === key)) {
        toast('Этот вариант уже добавлен.'); return;
      }
      changeRoom(code, room => { room.queue.push({key, voters:[]}); });
      renderRoomTools(code);
      toast('Добавлено в очередь');
      break;
    }
  }
});
window.addEventListener('hashchange', () => render(true));
render();

