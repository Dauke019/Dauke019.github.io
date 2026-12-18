'use strict';
// «Кадр» · мини-соцсеть: лента, профили, друзья, личные чаты.
// Загружается до app.js. Функции используют общие помощники из app.js во время вызова.

const socialPeople = [
  {id:'dana', name:'Дана', f:true, handle:'dana.film', color:'#ff9b58', city:'Алматы', taste:'Фантастика и детективы',
    bio:'Смотрю всё, где есть космос или загадка. По пятницам — киноклуб.', watching:'tvmaze-335', friendsCount:48,
    favs:['apple-1725365997','tvmaze-335','apple-400763833','apple-1585877256','tvmaze-430','tvmaze-180','anilist-9253','tvmaze-158','imdb-0816692','imdb-2543164','imdb-0083658'],
    reviews:[['apple-1725365997','Визуал и звук — это надо смотреть на большом экране. Циммер снова гений.',5],['tvmaze-335','Пересматриваю третий раз и всё равно замечаю новые детали.',5],['apple-400763833','Финал до сих пор обсуждаем с друзьями 🌀',4]]},
  {id:'amir', name:'Амир', f:false, handle:'amir_anim', color:'#7cc4ff', city:'Астана', taste:'Приключения и анимация',
    bio:'Мультфильмы — не только для детей. Собираю лучшие анимационные миры.', watching:'anilist-154587', friendsCount:31,
    favs:['apple-1338530881','anilist-21','anilist-154587','apple-291360661','apple-1335434155','apple-265727985','apple-255295077','apple-973589977','imdb-0088763','imdb-0325980'],
    reviews:[['apple-1338530881','Классика, которая с возрастом становится только смешнее.',5],['anilist-21','1000+ серий, и я не жалею ни об одной.',5],['anilist-154587','Самое спокойное и тёплое аниме за последние годы.',5]]},
  {id:'aliya', name:'Алия', f:true, handle:'aliya.reads', color:'#e6a3ff', city:'Алматы', taste:'Драмы и семейное кино',
    bio:'Люблю фильмы, после которых хочется помолчать. И хорошие саундтреки.', watching:'tvmaze-251', friendsCount:62,
    favs:['apple-313929027','tvmaze-251','apple-1713434224','apple-271282883','apple-292606147','anilist-21827','anilist-20665','apple-442123718','imdb-0332280','imdb-3783958'],
    reviews:[['apple-313929027','Музыка, свет, дождь — идеальный фильм на осенний вечер.',5],['tvmaze-251','Уютный сериал, который хочется смотреть с чаем.',4],['apple-1713434224','Грустно и тепло одновременно. Очень рекомендую.',5]]},
  {id:'timur', name:'Тимур', f:false, handle:'timur_otaku', color:'#ff6b6b', city:'Шымкент', taste:'Аниме и экшен',
    bio:'Аниме — моя слабость. Если не знаешь, что посмотреть, — пиши.', watching:'anilist-113415', friendsCount:87,
    favs:['anilist-16498','anilist-113415','anilist-1535','anilist-101922','anilist-11061','anilist-5114','anilist-127230','anilist-30'],
    reviews:[['anilist-16498','Лучший сюжетный поворот, который я видел в аниме.',5],['anilist-113415','Анимация боёв на другом уровне.',5],['anilist-1535','Классика. Лайт против L — это шахматы, а не аниме.',5]]},
  {id:'madina', name:'Мадина', f:true, handle:'madi_laughs', color:'#ffd36b', city:'Караганда', taste:'Комедии и ситкомы',
    bio:'Если смешно — я в деле. Знаю наизусть половину ситкомов.', watching:'tvmaze-49', friendsCount:55,
    favs:['tvmaze-49','tvmaze-526','tvmaze-431','tvmaze-174','tvmaze-80','tvmaze-318','tvmaze-539','apple-287917512','imdb-0107048'],
    reviews:[['tvmaze-49','Капитан Холт — лучший персонаж ситкомов, без вариантов.',5],['tvmaze-526','Включаю, когда грустно, — работает всегда.',5],['tvmaze-431','Знаю наизусть, но всё равно смеюсь.',4]]},
  {id:'arman', name:'Арман', f:false, handle:'arman.noir', color:'#9be37a', city:'Алматы', taste:'Криминал и драмы',
    bio:'Сериалы, где каждый эпизод — как маленький фильм.', watching:'tvmaze-618', friendsCount:24,
    favs:['tvmaze-169','tvmaze-527','tvmaze-179','tvmaze-618','tvmaze-32','apple-1484427364','tvmaze-465','tvmaze-565','imdb-0407887','imdb-0114369'],
    reviews:[['tvmaze-169','Лучший сериал в истории. Без обсуждений.',5],['tvmaze-527','Медленно, но затягивает с головой.',4],['tvmaze-32','Каждый сезон — отдельный маленький шедевр.',5]]},
  {id:'zhanna', name:'Жанна', f:true, handle:'zhanna_sakura', color:'#ff8fc7', city:'Актобе', taste:'Романтика и аниме',
    bio:'Романтические аниме и фильмы, после которых верю в лучшее.', watching:'anilist-124080', friendsCount:40,
    favs:['anilist-4224','anilist-20665','anilist-124080','anilist-101291','anilist-101921','anilist-21827','apple-313929027','apple-271282883'],
    reviews:[['anilist-4224','Плакала на последней серии 😭',5],['anilist-20665','Музыка плюс драма — значит слёзы.',5],['anilist-124080','Милота на максимум.',4]]},
  {id:'nurlan', name:'Нурлан', f:false, handle:'nurlan_hero', color:'#6be0d0', city:'Астана', taste:'Супергерои и блокбастеры',
    bio:'Marvel, DC и всё, что громко взрывается. Смотрю премьеры в первый день.', watching:'anilist-140960', friendsCount:73,
    favs:['apple-764632601','apple-1459467957','imdb-0848228','apple-6793590242','anilist-140960','tvmaze-4','tvmaze-11','apple-1606824145','imdb-4154756','imdb-0371746'],
    reviews:[['apple-764632601','Джокер Леджера — эталон злодея.',5],['apple-1459467957','Зал аплодировал, и я тоже.',5],['anilist-140960','Аня лучшая 🥜',5]]}
];
const socialSeedComments = {
  'dana-r0':[['amir','Пойдём на перепросмотр в комнату?'],['timur','Согласен, звук там космос.']],
  'timur-r0':[['zhanna','Только без спойлеров, я на 2 сезоне!']],
  'madina-r0':[['arman','Холт и Джейк — лучший дуэт.'],['aliya','Тоже начала смотреть из-за тебя 😄']],
  'nurlan-r2':[['amir','Аня 🥜🥜🥜']]
};
const socialReplies = {
  hello:['Привет! Что смотрим сегодня? 🍿','Хей! Как раз думал(а) тебе написать','Привет-привет 👋'],
  question:['Хм, дай подумаю… А ты что больше хочешь: посмеяться или подумать?','Честно, не знаю. Давай голосованием в комнате решим?','Скорее да, чем нет 😄'],
  any:['Ахах, согласен(на)','Давай обсудим вечером!','Вот это поворот 😮','Ок, договорились 👍','Скинь потом, что думаешь']
};
let socialState = null;
let feedFilter = 'friends';
let friendsTab = 'mine';
const replyTimers = {};

function soc() {
  if (socialState) return socialState;
  const now = Date.now(), min = 60000;
  socialState = load('kadr-social-v1', null) || {
    posts:[], likes:{}, comments:{}, read:{},
    chats:{
      dana:[{from:'dana', text:'Привет! Уже видел(а) вторую «Дюну»?', title:'apple-1725365997', at:now-52*min},
            {from:'dana', text:'Давай в пятницу посмотрим что-нибудь вместе 🍿', at:now-50*min}],
      amir:[{from:'me', text:'Что посоветуешь из мультфильмов?', at:now-26*60*min},
            {from:'amir', text:'Держи, классика 👇', title:'apple-1338530881', at:now-25*60*min}]
    },
    read:{amir:now}, base:now
  };
  return socialState;
}
function saveSocial() { store('kadr-social-v1', soc()); updateChatBadge(); }
function personFor(id) { return socialPeople.find(person => person.id === id); }
function said(person, male, female) { return person.f ? female : male; }
function ava(person, size = '') {
  const name = person ? person.name : (profile.name || 'Гость');
  const color = person ? person.color : '#f1cab0';
  return '<span class="ava ' + size + '" style="--c:' + color + '" aria-hidden="true">' + escape(name[0].toUpperCase()) + '</span>';
}
function ago(at) {
  const minutes = Math.round((Date.now() - at) / 60000);
  if (minutes < 1) return 'только что';
  if (minutes < 60) return minutes + ' мин назад';
  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours + ' ч назад';
  const days = Math.round(hours / 24);
  return days === 1 ? 'вчера' : days + ' дн. назад';
}
function hashNumber(text) { return [...text].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 9973, 7); }

// ——— Вкус и совпадение ———
function myTasteIds() {
  return [...new Set([...profile.favorites, ...Object.entries(profile.ratings).filter(([, s]) => s >= 4).map(([id]) => id)])];
}
function genreVector(ids) {
  const vector = {};
  ids.map(titleFor).filter(Boolean).forEach(t => { vector[t.genre] = (vector[t.genre] || 0) + 1; vector['#' + t.type] = (vector['#' + t.type] || 0) + 1; });
  return vector;
}
function topGenres(ids, count = 3) {
  return Object.entries(genreVector(ids)).filter(([k]) => !k.startsWith('#')).sort((a, b) => b[1] - a[1]).slice(0, count).map(([k]) => k);
}
function tasteMatch(person) {
  const mine = myTasteIds();
  if (!mine.length) return null;
  const a = genreVector(mine), b = genreVector(person.favs);
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  let dot = 0, na = 0, nb = 0;
  keys.forEach(k => { dot += (a[k] || 0) * (b[k] || 0); na += (a[k] || 0) ** 2; nb += (b[k] || 0) ** 2; });
  const common = person.favs.filter(id => mine.includes(id)).length;
  return Math.min(99, Math.round(30 + 58 * (dot / Math.sqrt(na * nb || 1)) + common * 6));
}
function matchLabel(person) {
  const match = tasteMatch(person);
  return match === null ? '' : '<span class="match" title="Совпадение вкусов">' + match + '% совпадение</span>';
}

// ——— Лента ———
function friendEvents() {
  const base = soc().base, min = 60000, events = [];
  socialPeople.forEach((p, i) => {
    events.push({id:p.id + '-w', who:p.id, kind:'watching', title:p.watching, at:base - (4 + i * 9) * min});
    p.reviews.forEach(([title, text, stars], r) => events.push({id:p.id + '-r' + r, who:p.id, kind:'review', title, text, stars, at:base - (35 + i * 47 + r * 410) * min}));
    events.push({id:p.id + '-f', who:p.id, kind:'favorite', title:p.favs[3], at:base - (160 + i * 73) * min});
    events.push({id:p.id + '-s', who:p.id, kind:'rate', title:p.favs[4], stars:4 + (i % 2), at:base - (700 + i * 120) * min});
  });
  return events;
}
function allEvents() {
  const mine = soc().posts.map(post => ({...post, who:'me', kind:'post'}));
  return [...mine, ...friendEvents()].filter(e => e.kind === 'post' || titleFor(e.title)).sort((a, b) => b.at - a.at);
}
function eventVerb(e) {
  const p = personFor(e.who);
  if (e.who === 'me') return e.title ? 'поделились фильмом' : 'написали пост';
  return {watching:said(p, 'смотрит сейчас', 'смотрит сейчас'), review:said(p, 'написал отзыв', 'написала отзыв'),
    favorite:said(p, 'добавил в любимые', 'добавила в любимые'), rate:said(p, 'оценил', 'оценила')}[e.kind];
}
function stars(n) { return n ? '<span class="stars" aria-label="' + n + ' из 5">' + '★'.repeat(n) + '<i>' + '★'.repeat(5 - n) + '</i></span>' : ''; }
function miniTitle(id, extra = '') {
  const t = titleFor(id);
  if (!t) return '';
  return '<a class="mini-title" href="#title/' + t.id + '"><img alt="" loading="lazy" src="' + escape(posterFor(t)) + '"><span><b>' + escape(t.name) + '</b><small>' +
    escape([t.type, t.genre, t.year].filter(Boolean).join(' · ')) + '</small>' + extra + '</span></a>';
}
function postComments(id) {
  const seeded = (socialSeedComments[id] || []).map(([who, text], i) => ({who, text, at:soc().base - (20 - i) * 60000}));
  return [...seeded, ...(soc().comments[id] || [])];
}
function postCard(e) {
  const p = personFor(e.who), me = e.who === 'me';
  const liked = Boolean(soc().likes[e.id]);
  const likes = (me ? 0 : 2 + hashNumber(e.id) % 14) + (liked ? 1 : 0);
  const comments = postComments(e.id);
  const author = me ? '<b>' + escape(profile.name || 'Вы') + '</b>' : '<a href="#user/' + p.id + '"><b>' + p.name + '</b></a>';
  return '<article class="post" id="post-' + e.id + '"><header class="post-head">' + (me ? ava(null) : '<a href="#user/' + p.id + '">' + ava(p) + '</a>') +
    '<div>' + author + ' <span class="meta">' + eventVerb(e) + '</span><div class="meta">' + ago(e.at) + '</div></div></header>' +
    (e.text ? '<p class="post-text">' + escape(e.text) + '</p>' : '') +
    (e.title ? miniTitle(e.title, stars(e.stars)) : '') +
    '<footer class="post-actions">' +
    '<button type="button" class="ghost" data-action="like" data-value="' + e.id + '" aria-pressed="' + liked + '">' + (liked ? '♥' : '♡') + ' ' + likes + '</button>' +
    '<button type="button" class="ghost" data-action="comment-toggle" data-value="' + e.id + '">💬 ' + comments.length + '</button>' +
    (e.title ? '<a class="ghost" href="#share/' + e.title + '">↗ Отправить другу</a>' : '') +
    (e.kind === 'watching' && playbackFor(e.title) ? button('Смотреть вместе', 'create-room', e.title, 'ghost') : '') +
    (e.kind === 'watching' && !me ? '<a class="ghost" href="#chat/' + p.id + '">Написать</a>' : '') +
    (me ? '<button type="button" class="ghost" data-action="remove-post" data-value="' + e.id + '">Удалить</button>' : '') +
    '</footer><div class="post-comments">' + comments.map(c => {
      const cp = c.who === 'me' ? null : personFor(c.who);
      return '<div class="comment-line">' + ava(cp, 'sm') + '<p><b>' + escape(cp ? cp.name : (profile.name || 'Вы')) + '</b> ' + escape(c.text) + '</p></div>';
    }).join('') +
    '<form class="comment-form" data-form="post-comment" data-id="' + e.id + '"><input name="text" maxlength="200" required placeholder="Ответить…" aria-label="Комментарий к посту"><button class="btn">→</button></form></div></article>';
}
function shareOptions(selected = '') {
  const own = [...new Set([...profile.favorites, ...profile.later, ...recentTitles().map(t => t.id)])].map(titleFor).filter(Boolean);
  const popular = categories.flatMap(c => titles.filter(t => t.type === c.type).slice(0, 8));
  const groups = [['Мои списки', own], ['Популярное', popular.filter(t => !own.includes(t))]];
  return '<option value="">— без фильма —</option>' + groups.filter(([, list]) => list.length).map(([label, list]) =>
    '<optgroup label="' + label + '">' + list.map(t => '<option value="' + t.id + '"' + (t.id === selected ? ' selected' : '') + '>' + escape(t.name) + ' · ' + t.type + '</option>').join('') + '</optgroup>').join('');
}
function feedPage() {
  const events = allEvents().filter(e => feedFilter === 'all' ? true : feedFilter === 'mine' ? e.who === 'me' : e.who === 'me' || profile.friends.includes(e.who));
  const suggestions = socialPeople.filter(p => !profile.friends.includes(p.id)).slice(0, 3);
  return '<div class="social-head">' + heading('Лента', 'Что смотрят и советуют друзья. Делитесь впечатлениями и зовите в комнату.') +
    '<div class="actions">' + link('Друзья · ' + profile.friends.length, '#friends') + link('Чаты', '#chats') + '</div></div>' +
    '<div class="feed-layout"><div class="feed">' +
    '<div class="stories" aria-label="Сейчас смотрят">' + socialPeople.filter(p => profile.friends.includes(p.id)).map(p =>
      '<a href="#user/' + p.id + '" class="story">' + ava(p, 'lg') + '<small>' + p.name + '</small><i>' + escape(titleFor(p.watching)?.name || '') + '</i></a>').join('') +
      '<a href="#friends" class="story"><span class="ava lg add">+</span><small>Найти</small></a></div>' +
    '<form class="panel composer" data-form="post"><div class="person">' + ava(null) + '<b>' + escape(profile.name || 'Гость') + '</b></div>' +
    '<textarea name="text" rows="2" maxlength="500" placeholder="Что посмотрели? Чем зацепило?" aria-label="Текст поста"></textarea>' +
    '<div class="composer-tools"><select name="title" aria-label="Прикрепить фильм">' + shareOptions() + '</select>' +
    '<select name="stars" aria-label="Оценка"><option value="0">Без оценки</option>' + [5,4,3,2,1].map(n => '<option value="' + n + '">' + '★'.repeat(n) + '</option>').join('') + '</select>' +
    '<button class="btn primary">Опубликовать</button></div></form>' +
    '<div class="catalog-tabs" aria-label="Фильтр ленты">' + [['friends','Друзья'],['all','Все'],['mine','Мои посты']].map(([k, l]) =>
      '<button class="chip" data-action="feed-filter" data-value="' + k + '" aria-pressed="' + (feedFilter === k) + '">' + l + '</button>').join('') + '</div>' +
    (events.length ? events.map(postCard).join('') : '<p class="empty">Пока пусто. Напишите первый пост или добавьте друзей.</p>') +
    '</div><aside class="feed-side"><section class="panel"><h2>Сейчас смотрят</h2>' +
    socialPeople.filter(p => profile.friends.includes(p.id)).map(p => {
      const t = titleFor(p.watching);
      return t ? '<a class="row now" href="#user/' + p.id + '">' + ava(p) + '<span><b>' + p.name + '</b><small>' + escape(t.name) + '</small></span><i class="live">●</i></a>' : '';
    }).join('') + '</section>' +
    (suggestions.length ? '<section class="panel"><h2>Возможно, знакомы</h2>' + suggestions.map(p =>
      '<div class="row"><a class="person" href="#user/' + p.id + '">' + ava(p) + '<span><b>' + p.name + '</b><small class="meta">' + p.taste + '</small></span></a>' +
      button('+', 'friend', p.id, 'icon') + '</div>').join('') + '</section>' : '') +
    '</aside></div>';
}

// ——— Друзья и профили ———
function personRow(p) {
  const friend = profile.friends.includes(p.id), t = titleFor(p.watching);
  return '<div class="row person-row"><a class="person" href="#user/' + p.id + '">' + ava(p, 'lg') + '<span><b>' + p.name + '</b> ' + matchLabel(p) +
    '<small class="meta">' + p.taste + (t ? ' · смотрит «' + escape(t.name) + '»' : '') + '</small></span></a><div class="card-actions">' +
    (friend ? link('Написать', '#chat/' + p.id) : '') + button(friend ? 'Удалить' : '+ Добавить', 'friend', p.id, friend ? 'subtle' : 'primary') + '</div></div>';
}
function friendsPage() {
  return heading('Друзья', 'Находите людей с похожим вкусом, смотрите их любимое и зовите в комнату.') +
    '<div class="catalog-tabs">' + [['mine','Мои друзья · ' + profile.friends.length],['find','Найти людей']].map(([k, l]) =>
      '<button class="chip" data-action="friends-tab" data-value="' + k + '" aria-pressed="' + (friendsTab === k) + '">' + l + '</button>').join('') + '</div>' +
    '<section class="panel"><label for="friend-query" class="sr">Поиск по имени</label><input id="friend-query" type="search" placeholder="Имя, жанр или город"><div id="friend-list"></div></section>';
}
function updateFriendList() {
  const input = document.querySelector('#friend-query');
  if (!input) return;
  const q = input.value.trim().toLocaleLowerCase('ru');
  const list = socialPeople.filter(p => (friendsTab === 'mine' ? profile.friends.includes(p.id) : !profile.friends.includes(p.id)) &&
    [p.name, p.taste, p.city, p.handle].join(' ').toLocaleLowerCase('ru').includes(q))
    .sort((a, b) => (tasteMatch(b) || 0) - (tasteMatch(a) || 0));
  document.querySelector('#friend-list').innerHTML = list.map(personRow).join('') ||
    '<p class="empty">' + (friendsTab === 'mine' && !q ? 'Друзей пока нет. Откройте «Найти людей».' : 'Никого не нашли.') + '</p>';
}
function userPage(id) {
  const p = personFor(id);
  if (!p) return heading('Пользователь не найден') + link('К друзьям', '#friends');
  const friend = profile.friends.includes(p.id), mine = myTasteIds();
  const common = p.favs.filter(x => mine.includes(x)).map(titleFor).filter(Boolean);
  const cover = titleFor(p.favs[0]);
  const events = friendEvents().filter(e => e.who === p.id && titleFor(e.title)).sort((a, b) => b.at - a.at);
  const match = tasteMatch(p);
  return '<a class="crumb link" href="#friends">← Друзья</a><section class="profile-hero"><img class="scene" alt="" src="' + escape(cover ? posterFor(cover) : '') + '">' +
    '<div class="profile-main">' + ava(p, 'xl') + '<div><h1 class="title">' + p.name + '</h1><p class="meta">@' + p.handle + ' · ' + p.city + '</p><p>' + escape(p.bio) + '</p>' +
    '<div class="tags">' + topGenres(p.favs).map(g => '<span class="tag">' + escape(g) + '</span>').join('') + '</div>' +
    '<div class="actions">' + link('Написать', '#chat/' + p.id, 'primary') + button(friend ? '✓ В друзьях' : '+ Добавить в друзья', 'friend', p.id, 'subtle') + '</div></div></div>' +
    '<dl class="stats"><div><dt>Любимых</dt><dd>' + p.favs.length + '</dd></div><div><dt>Отзывов</dt><dd>' + p.reviews.length + '</dd></div><div><dt>Друзей</dt><dd>' + p.friendsCount + '</dd></div>' +
    '<div><dt>Совпадение</dt><dd>' + (match === null ? '—' : match + '%') + '</dd></div></dl></section>' +
    (match === null ? '<p class="meta hint">Добавьте фильмы в любимые или поставьте оценки, чтобы увидеть совпадение вкусов.</p>' : '') +
    (titleFor(p.watching) ? section('Сейчас ' + said(p, 'смотрит', 'смотрит'), miniTitle(p.watching, '<span class="live-tag">● в эфире</span>')) : '') +
    (common.length ? section('У вас общие любимые', grid(common)) : '') +
    section('Любимое у ' + (p.name.endsWith('а') || p.name.endsWith('я') ? p.name.slice(0, -1) + 'ы' : p.name + 'а'), grid(p.favs.map(titleFor).filter(Boolean))) +
    section('Активность', '<div class="feed">' + events.slice(0, 5).map(postCard).join('') + '</div>');
}
function myProfileExtras() {
  const genres = topGenres(myTasteIds());
  const posts = allEvents().filter(e => e.who === 'me');
  const friendsList = socialPeople.filter(p => profile.friends.includes(p.id));
  return '<dl class="stats inline-stats"><div><dt>Любимых</dt><dd>' + profile.favorites.length + '</dd></div><div><dt>Оценок</dt><dd>' + Object.keys(profile.ratings).length +
    '</dd></div><div><dt>Друзей</dt><dd>' + friendsList.length + '</dd></div><div><dt>Постов</dt><dd>' + posts.length + '</dd></div></dl>' +
    (genres.length ? '<div class="tags"><span class="meta">Мой вкус:</span>' + genres.map(g => '<span class="tag">' + escape(g) + '</span>').join('') + '</div>' : '') +
    section('Друзья', friendsList.length ? '<div class="avatars">' + friendsList.map(p => '<a href="#user/' + p.id + '" class="ava-link">' + ava(p, 'lg') + '<small>' + p.name + '</small></a>').join('') +
      '<a href="#friends" class="ava-link"><span class="ava lg add">+</span><small>Найти</small></a></div>' : '<p class="empty">Друзей пока нет.</p>', '<a class="link" href="#friends">Все →</a>') +
    (posts.length ? section('Мои посты', '<div class="feed">' + posts.map(postCard).join('') + '</div>') : '');
}
function friendsForTitle(id) {
  const fans = socialPeople.filter(p => p.favs.includes(id) || p.reviews.some(r => r[0] === id) || p.watching === id);
  const reviewsHtml = socialPeople.flatMap(p => p.reviews.map((r, i) => [p, r, i]).filter(([, r]) => r[0] === id)).map(([p, r]) =>
    '<article class="comment"><div class="person"><a href="#user/' + p.id + '">' + ava(p) + '</a><b>' + p.name + '</b><small>' + stars(r[2]) + '</small>' +
    (profile.friends.includes(p.id) ? '<span class="tag">друг</span>' : '') + '</div><p>' + escape(r[1]) + '</p></article>').join('');
  if (!fans.length) return '<section class="panel friends-like"><div class="row"><div><h2>Друзья</h2><p class="meta">Пока никто из друзей не отмечал этот фильм. Посоветуйте его первым.</p></div>' + link('↗ Отправить другу', '#share/' + id, 'primary') + '</div></section>';
  return '<section class="panel friends-like"><div class="row"><div class="avatars tight">' + fans.map(p => '<a href="#user/' + p.id + '" title="' + p.name + '">' + ava(p) + '</a>').join('') +
    '<p class="meta">' + fans.map(p => p.name).slice(0, 3).join(', ') + (fans.length > 3 ? ' и ещё ' + (fans.length - 3) : '') + ' — ' + (fans.length === 1 ? said(fans[0], 'нравится ему', 'нравится ей') : 'нравится им') + '</p></div>' +
    link('↗ Отправить другу', '#share/' + id, 'primary') + '</div>' + (reviewsHtml ? '<h3 class="sub">Отзывы людей из «Кадра»</h3>' + reviewsHtml : '') + '</section>';
}

// ——— Чаты ———
function unreadFor(id) {
  const read = soc().read[id] || 0;
  return (soc().chats[id] || []).filter(m => m.from !== 'me' && m.at > read).length;
}
function updateChatBadge() {
  const badge = document.querySelector('#chat-badge');
  if (!badge) return;
  const total = Object.keys(soc().chats).reduce((sum, id) => sum + unreadFor(id), 0);
  badge.textContent = total || '';
}
function chatsPage() {
  const ids = [...new Set([...Object.keys(soc().chats), ...profile.friends])].filter(personFor);
  const rows = ids.map(id => [id, (soc().chats[id] || []).at(-1)]).sort((a, b) => (b[1]?.at || 0) - (a[1]?.at || 0));
  return heading('Чаты', 'Переписка с друзьями: делитесь фильмами и зовите смотреть вместе.') + '<section class="panel chat-list">' +
    (rows.length ? rows.map(([id, last]) => {
      const p = personFor(id), unread = unreadFor(id);
      const preview = last ? (last.from === 'me' ? 'Вы: ' : '') + (last.room ? '🍿 Приглашение в комнату' : last.text || (last.title ? '🎬 ' + (titleFor(last.title)?.name || 'Фильм') : '')) : 'Начните переписку';
      return '<a class="row chat-row' + (unread ? ' unread' : '') + '" href="#chat/' + id + '">' + ava(p, 'lg') + '<span><b>' + p.name + '</b><small>' + escape(preview) + '</small></span>' +
        '<span class="chat-meta"><small>' + (last ? ago(last.at) : '') + '</small>' + (unread ? '<i class="dot">' + unread + '</i>' : '') + '</span></a>';
    }).join('') : '<p class="empty">Добавьте друзей, чтобы начать переписку.</p>') + '</section>';
}
function bubble(m, p) {
  const me = m.from === 'me', t = m.title && titleFor(m.title);
  let body = m.text ? '<p>' + escape(m.text) + '</p>' : '';
  if (t) body += miniTitle(t.id);
  if (m.room) {
    const room = readRoom(m.room), media = room && playbackFor(room.title);
    body += '<a class="room-invite" href="#room/' + m.room + '"><b>🍿 ' + (media ? escape(media.name) : 'Комната') + '</b><small>Код ' + m.room + ' · войти в комнату →</small></a>';
  }
  return '<div class="bubble ' + (me ? 'me' : 'them') + '">' + body + '<time>' + new Date(m.at).toLocaleTimeString('ru-RU', {hour:'2-digit', minute:'2-digit'}) + '</time></div>';
}
function chatPage(id) {
  const p = personFor(id);
  if (!p) return chatsPage();
  const messages = soc().chats[id] || [];
  return '<a class="crumb link" href="#chats">← Чаты</a><section class="panel dm-panel"><header class="dm-head"><a class="person" href="#user/' + p.id + '">' + ava(p, 'lg') +
    '<span><b>' + p.name + '</b><small class="meta"><i class="live">●</i> в сети · смотрит «' + escape(titleFor(p.watching)?.name || '') + '»</small></span></a>' + link('Профиль', '#user/' + p.id, 'subtle') + '</header>' +
    '<div class="dm" id="dm" aria-live="polite">' + (messages.length ? messages.map(m => bubble(m, p)).join('') : '<p class="empty">Напишите ' + p.name + ' первым.</p>') + '</div>' +
    '<div id="typing" class="meta typing"></div>' +
    '<form class="dm-form" data-form="dm" data-id="' + id + '"><input name="text" maxlength="300" autocomplete="off" placeholder="Сообщение" aria-label="Сообщение"><button class="btn primary" aria-label="Отправить">➤</button></form>' +
    '<details class="dm-tools"><summary>＋ Поделиться фильмом или позвать смотреть</summary>' +
    '<form class="form" data-form="dm-share" data-id="' + id + '"><label for="dm-title">Фильм из каталога</label><select id="dm-title" name="title" required>' + shareOptions() + '</select><button class="btn">🎬 Отправить фильм</button></form>' +
    '<form class="form" data-form="dm-room" data-id="' + id + '"><label for="dm-room">Смотреть вместе в «Кадре»</label><select id="dm-room" name="title">' + mediaOptions() + '</select><button class="btn primary">🍿 Создать комнату и позвать</button></form>' +
    '</details><p class="meta demo-note">Демо-режим: друзья в прототипе отвечают автоматически.</p></section>';
}
function wireChat(id) {
  const box = document.querySelector('#dm');
  if (!box) return;
  box.scrollTop = box.scrollHeight;
  soc().read[id] = Date.now();
  saveSocial();
}
function sendMessage(id, message) {
  const chats = soc().chats;
  chats[id] = [...(chats[id] || []), {from:'me', at:Date.now(), ...message}].slice(-80);
  saveSocial();
  if (route()[0] === 'chat' && route()[1] === id) {
    document.querySelector('#dm').innerHTML = chats[id].map(m => bubble(m, personFor(id))).join('');
    wireChat(id);
  }
  scheduleReply(id, message);
}
function replyText(p, message) {
  const text = (message.text || '').toLocaleLowerCase('ru');
  const pick = list => list[Math.floor(Math.random() * list.length)].replace('(а)', p.f ? 'а' : '').replace('(на)', p.f ? 'на' : '');
  if (message.room) return 'Уже захожу в комнату ' + message.room + ' 🍿 Только без спойлеров!';
  if (message.title) {
    const t = titleFor(message.title);
    if (p.favs.includes(message.title)) return 'О, «' + t.name + '» — один из моих любимых! ❤️';
    if (t && topGenres(p.favs).includes(t.genre)) return '«' + t.name + '»? Мой жанр, добавляю в «Смотреть позже» 👀';
    return 'Не смотрел' + (p.f ? 'а' : '') + ' «' + (t ? t.name : 'это') + '». Стоит? Давай вместе посмотрим трейлер';
  }
  if (/посовет|что посмотр|что глянуть/.test(text)) {
    const t = titleFor(p.favs[Math.floor(Math.random() * 4)]);
    return {text:'Попробуй вот это, мне очень зашло 👇', title:t?.id};
  }
  if (/привет|салам|хай|здравств/.test(text)) return pick(socialReplies.hello);
  if (text.includes('?')) return pick(socialReplies.question);
  return pick(socialReplies.any);
}
function scheduleReply(id, message) {
  const p = personFor(id);
  if (!p) return;
  clearTimeout(replyTimers[id]);
  const typing = () => { const el = document.querySelector('#typing'); if (el && route()[1] === id) el.textContent = p.name + ' печатает…'; };
  setTimeout(typing, 500);
  replyTimers[id] = setTimeout(() => {
    const answer = replyText(p, message);
    const reply = typeof answer === 'string' ? {text:answer} : answer;
    const chats = soc().chats;
    chats[id] = [...(chats[id] || []), {from:id, at:Date.now(), ...reply}];
    const here = route()[0] === 'chat' && route()[1] === id;
    if (here) {
      document.querySelector('#dm').innerHTML = chats[id].map(m => bubble(m, p)).join('');
      document.querySelector('#typing').textContent = '';
      wireChat(id);
    } else {
      saveSocial();
      toast(p.name + ': ' + (reply.text || 'прислал' + (p.f ? 'а' : '') + ' фильм'));
    }
  }, 1600 + Math.random() * 1200);
}
function sharePage(titleId) {
  const t = titleFor(titleId);
  if (!t) return heading('Фильм не найден') + link('В каталог', '#catalog');
  const friendsList = socialPeople.filter(p => profile.friends.includes(p.id));
  return '<a class="crumb link" href="#title/' + t.id + '">← К фильму</a>' + heading('Отправить другу', 'Выберите, кому посоветовать фильм. Можно добавить сообщение.') +
    '<section class="panel">' + miniTitle(t.id) + '<form class="form share-form" data-form="share" data-id="' + t.id + '"><label for="share-text">Сообщение</label>' +
    '<input id="share-text" name="text" maxlength="200" value="Посмотри, тебе понравится!"><fieldset class="share-people"><legend>Кому</legend>' +
    (friendsList.length ? friendsList.map(p => '<label class="share-person"><input type="checkbox" name="to" value="' + p.id + '">' + ava(p) + '<span><b>' + p.name + '</b><small>' + matchLabel(p) + '</small></span></label>').join('') :
      '<p class="empty">Сначала добавьте друзей.</p>') + '</fieldset><button class="btn primary">Отправить</button></form></section>';
}

// ——— Обработчики ———
function socialClick(action, value, control) {
  switch (action) {
    case 'like': {
      const likes = soc().likes;
      if (likes[value]) delete likes[value]; else likes[value] = true;
      saveSocial();
      const event = allEvents().find(e => e.id === value);
      const card = control.closest('.post');
      if (event && card) card.outerHTML = postCard(event);
      return true;
    }
    case 'comment-toggle': {
      const card = control.closest('.post');
      card.classList.toggle('commenting');
      card.querySelector('.comment-form input')?.focus();
      return true;
    }
    case 'feed-filter': feedFilter = value; render(); return true;
    case 'friends-tab':
      friendsTab = value;
      document.querySelectorAll('[data-action=friends-tab]').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.value === value)));
      updateFriendList(); return true;
    case 'remove-post':
      soc().posts = soc().posts.filter(post => post.id !== value); saveSocial(); render(); toast('Пост удалён'); return true;
  }
  return false;
}
function socialSubmit(kind, form, input) {
  switch (kind) {
    case 'post': {
      const text = String(input.get('text') || '').trim(), title = String(input.get('title') || '');
      if (!text && !title) { toast('Напишите текст или прикрепите фильм'); return true; }
      soc().posts.unshift({id:'me-' + Date.now(), text, title, stars:Number(input.get('stars')) || 0, at:Date.now()});
      if (title && Number(input.get('stars'))) profile.ratings[title] = Number(input.get('stars'));
      saveSocial(); feedFilter = feedFilter === 'mine' ? 'mine' : 'friends'; render(); toast('Пост опубликован'); return true;
    }
    case 'post-comment': {
      const text = String(input.get('text') || '').trim();
      if (!text) return true;
      const id = form.dataset.id, comments = soc().comments;
      comments[id] = [...(comments[id] || []), {who:'me', text, at:Date.now()}];
      saveSocial();
      const event = allEvents().find(e => e.id === id);
      const card = form.closest('.post');
      card.outerHTML = postCard(event);
      document.querySelector('#post-' + CSS.escape(id))?.classList.add('commenting');
      return true;
    }
    case 'dm': {
      const text = String(input.get('text') || '').trim();
      if (!text) return true;
      form.reset(); sendMessage(form.dataset.id, {text}); form.querySelector('input').focus(); return true;
    }
    case 'dm-share': {
      const title = String(input.get('title') || '');
      if (!title) { toast('Выберите фильм'); return true; }
      sendMessage(form.dataset.id, {text:'', title}); form.closest('details').open = false; return true;
    }
    case 'dm-room': {
      const code = addRoom(String(input.get('title')), {stay:true, name:'Кино: вы и ' + personFor(form.dataset.id).name});
      if (code) {
        changeRoom(code, room => { if (!room.invited.includes(form.dataset.id)) room.invited.push(form.dataset.id); });
        sendMessage(form.dataset.id, {text:'Го смотреть вместе?', room:code});
        form.closest('details').open = false;
      }
      return true;
    }
    case 'share': {
      const to = input.getAll('to').map(String);
      if (!to.length) { toast('Выберите хотя бы одного друга'); return true; }
      const text = String(input.get('text') || '').trim();
      to.forEach(id => sendMessage(id, {text, title:form.dataset.id}));
      go(to.length === 1 ? '#chat/' + to[0] : '#chats');
      toast(to.length === 1 ? 'Отправлено: ' + personFor(to[0]).name : 'Отправлено друзьям: ' + to.length);
      return true;
    }
  }
  return false;
}
