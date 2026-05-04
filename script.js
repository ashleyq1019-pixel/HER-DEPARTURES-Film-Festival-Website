document.addEventListener('DOMContentLoaded', () => {
    const homeView = document.getElementById('homeView');
    const filmView = document.getElementById('filmView');
    const filmDetailContainer = document.getElementById('filmDetailContainer');
    const backBtn = document.getElementById('backBtn');

    // 电影数据
    const filmsData = {
        thelma: {
            title: 'Thelma & Louise',
            year: '1991',
            director: 'Ridley Scott',
            from: 'A contained life',
            to: 'An irreversible leap',
            poster: 'https://cdn.quotesgram.com/img/62/54/2042447786-010-thelma-and-louise-theredlist.jpg',
            bgPoster: 'https://cdn.quotesgram.com/img/62/54/2042447786-010-thelma-and-louise-theredlist.jpg',
            stills: [
                'https://www.themarysue.com/wp-content/uploads/2021/05/thelma-and-louis-still-slaps-hard.jpg?resize=1200%2C815?w=1200',
                'https://criterion-production.s3.amazonaws.com/carousel-files/sEkPeV2vYu5JWWUyR9YwnX0X1BaCGwPS13rRNlJZ.jpg',
                'https://www.culturamente.it/wp-content/uploads/2021/07/Thelma-e-Louise-film-recensione-scaled.jpg'
            ],
            synopsis: `<p>Thelma and Louise follows a housewife and a waitress from Arkansas who, during a weekend trip, kill a man while resisting sexual assault and begin a flight they cannot reverse. Driving their green Thunderbird across desert landscapes and police pursuit, they move through a world that offers no viable return.</p>
                       <p>Within this festival, it represents the most visible and irreversible female departure. Their escape does not lead to freedom; rather, it marks the absence of any livable option. This film opens the festival as a reference point, a model of the loudest form of leaving: faced with a world that offers no space for them, they choose an act that cannot be undone. Ending in death, this gesture becomes the most powerful symbol of female refusal in cinema, and a reminder of its cost.</em></p>
                       <p>The festival does not seek to replicate this model, but to place it in relation to other forms. It asks whether female departure must always take this form, and what possibilities might exist for ordinary women in everyday life beyond such extremes.</p>`,
            quote: '"Let\'s Keep going."',
            quoteAuthor: '— Thelma & Louise'
        },
        angels: {
            title: 'Angels Wear White',
            year: '2017',
            director: 'Vivian Qu',
            from: 'The Invisible Margins',
            to: 'Becoming Seen',
            poster: 'https://ts4.tc.mm.bing.net/th/id/OIP-C.j9DwvOQdorTi9D8fpMBNiAHaEA?rs=1&pid=ImgDetMain&o=7&rm=3',
            bgPoster: 'https://ts4.tc.mm.bing.net/th/id/OIP-C.j9DwvOQdorTi9D8fpMBNiAHaEA?rs=1&pid=ImgDetMain&o=7&rm=3',
            stills: [
                'https://ts2.tc.mm.bing.net/th/id/OIP-C.NuHN_XOBClbx673yvLh6DwHaEA?rs=1&pid=ImgDetMain&o=7&rm=3',
                'https://ts4.tc.mm.bing.net/th/id/OIP-C.dRTSQuWR62w-Ixf4tSBsngHaDt?pid=ImgDet&w=474&h=237&rs=1&o=7&rm=3',
                'https://ts3.tc.mm.bing.net/th/id/OIP-C.o_XG3NJQefJmE38J6pa4VgHaLJ?rs=1&pid=ImgDetMain&o=7&rm=3'
            ],
            synopsis: `<p>Xiao Mi, an underage girl working at a seaside motel, witnesses a sexual assault one night. Without legal identity or stable residence, she is caught between silence and speaking out. The film observes, with restrained camerawork, the near-invisible conditions in which women at the social margin survive systemic violence, and one small but meaningful departure.</p>
                       <p>We tend to understand departure as movement from one place to another. But Angels Wear White presents a different condition: her departure is not always exit. It can also be forced interruption, or a quiet withdrawal that happens in place. The two girl victims: Xiao Wen tries to speak but is absorbed by the system, while Xin Xin remains silent and trapped by trauma. Xiao Mi faces a more fundamental question: whether she is permitted to exist at all. She weighs silence against speaking out, survival against resistance. When she breaks the chain and rides away, the moment does not open onto a clear future. She simply enters uncertainty.</p>
                       <p>This is where this film connects to the festival. Her departure is not movement toward a destination, but an act that takes place within constraint. It guarantees nothing, but it allows someone who was invisible to begin to appear. In that sense, it is already an arrival.</p>`,
            quote: '"I\'ve lived in fifteen different places."',
            quoteAuthor: '— Angels Wear White'
        },
        springtide: {
            title: 'Spring Tide',
            year: '2019',
            director: 'Lina Yang',
            from: 'Silence as Captivity',
            to: 'Silence as Departure',
            poster: 'https://pic1.zhimg.com/v2-d840db8f60d04796bd28e54183632ee4_b.jpg',
            bgPoster: 'https://pic1.zhimg.com/v2-d840db8f60d04796bd28e54183632ee4_b.jpg',
            stills: [
                'https://ts1.tc.mm.bing.net/th/id/OIP-C.HNdcgd45Ee9kVUc6HWHjNAHaDH?rs=1&pid=ImgDetMain&o=7&rm=3',
                'https://news.cnjiwang.com/jwyc/202005/W020200506559260561852.jpg',
                'https://ts1.tc.mm.bing.net/th/id/R-C.2630874d0a5f93935550ddfc0a849b7d?rik=nFefMz5uAzmOwQ&riu=http%3a%2f%2fwenhui.whb.cn%2fu%2fcms%2fwww%2f202006%2f10074740oo6q.png&ehk=3PLNYiYIHMqGRwGZN9DjDDqghz6RqaKbbo8Wkvm6aic%3d&risl=&pid=ImgRaw&r=0'
            ],
            synopsis: `<p>Guo Jianbo is a social news journalist living with her mother and young daughter. Her mother is warm and sociable in the community, but with her own daughter, there is a wall neither of them can cross. Under years of verbal abuse and emotional conflict, Guo responds with silence. Her daughter grows up in the cracks between them, quietly forming her own personality. The film follows three generations of women living under the same roof, bound together and pulling apart.</p>
                       <p>This is the quietest departure in the festival. Guo's leaving does not happen only in that final seven-minute monologue. Long before that, she has already begun to go: she stops responding to her mother's attacks, replaces argument with silence, fills her days with work. No confrontation, no explosion. Just a slow withdrawal from a relationship that keeps hurting her.</p>
                       <p>Here, her departure is not leaving a place. It is an emotional cut. No ceremony, no endpoint. But somewhere in that silence, she takes her voice back.</p>`,
            quote: '"When you\'re quiet the world is also quiet. Let\'s just stay quietly like this for a while."',
            quoteAuthor: '— Spring Tide'
        },
        nomadland: {
            title: 'Nomadland',
            year: '2020',
            director: 'Chloé Zhao',
            from: 'A Fixed House',
            to: 'A Mobile Belonging',
            poster: 'https://wallpaperaccess.com/full/9114690.jpg',
            bgPoster: 'https://wallpaperaccess.com/full/9114690.jpg',
            stills: [
                'https://media.cnn.com/api/v1/images/stellar/prod/210309144117-nomadland-making-of-11.jpg?q=w_1110,c_fill',
                'https://www.nme.com/wp-content/uploads/2021/03/Nomadland_Francis_McDormand_Still-1392x884.jpg',
                'https://filmipilvi.fi/wp-content/uploads/2021/12/nomadland_EtJDrV-2048x1371.jpg'
            ],
            synopsis: `<p>After losing everything in the Great Recession, Fern, a woman in her sixties, hits the road alone in a van. She crosses the American West, takes seasonal work, and meets others living the same way. The film does not tell a story of leaving so much as a story of moving, where mobility itself becomes a way of life.</p>
                       <p>If Thelma & Louise frames departure as rupture, Nomadland rewrites it as a continuous state. There is no single moment when Fern leaves; her home is taken by economic change before she ever makes a choice. Rather than rebuilding stability, she lets the van become home and movement become routine.</p>
                       <p>The film opens a more contemporary angle on her departure: it is no longer only about leaving a relationship or a family role, but about how a woman reorganises herself within unstable labour and living conditions. Fern's journey is about both stepping outside the traditional domestic role and facing loss, mobility, and uncertainty in the world as it is now.</p>
                       <p>In this dailiness, Nomadland turns female departure from a single event into a way of existing. It does not answer where you go after you leave. It leaves a more open question: when a woman is no longer defined by being fixed in place, is the movement itself already an arrival?</p>`,
            quote: '"I\'m not homeless. I\'m just houseless."',
            quoteAuthor: '— Nomadland'
        },
        determined: {
            title: 'Like A Rolling Stone',
            year: '2024',
            director: 'Lichuan Yin',
            from: 'The Role of Wife and Mother',
            to: 'The Road Without an Endpoint',
            poster: 'https://files.cbnweek.com/66df0c35a6954f71a98cb5b7b0ed39b7_1200x675',
            bgPoster: 'https://files.cbnweek.com/66df0c35a6954f71a98cb5b7b0ed39b7_1200x675',
            stills: [
                'https://www.huacemedia.com/upload/2024/08/28/17248126333396dr10f.jpg',
                'https://ts4.tc.mm.bing.net/th/id/OIP-C.12KF2gzV1z8NeB1OEKBhDQHaEe?rs=1&pid=ImgDetMain&o=7&rm=3',
                'https://bkimg.cdn.bcebos.com/smart/0b7b02087bf40ad162d93921177706dfa9ec8b1360e7-bkimg-process,v_1,rw_16,rh_9,maxl_504?x-bce-process=image/format,f_auto'
            ],
            synopsis: `<p>Based on the real experience of Su Min, the film follows Li Hong, a woman in her fifties who has spent years inside a suffocating marriage and the constraints of motherhood. After a family confrontation, she decides to set off on a solo road trip in search of freedom, with no fixed destination. The film portrays both the courage and the cost of leaving for contemporary Chinese women living within the limits of everyday reality.</p>
                       <p>As the most recent film in the festival, Like a Rolling Stone brings female departure back to the lived reality of contemporary Chinese women. Su Min, the woman behind the story, is still on the road today, still navigating divorce and uncertainty. There is no resolved ending, and that is precisely what makes it feel true. And Li Hong's journey is long, solitary, and unresolved. She is no braver than Thelma and Louise, no freer than Fern. But what she has is this: no script, no writer to give her a happy ending. She just starts the engine.</p>
                       <p>The film returns her departure to the ordinary. Not myth, not symbol. A choice that is happening right now, on some road, in the moment an ordinary woman decides to move. It promises nothing. But it shows us that this kind of leaving is real.</p>`,
            quote: '"I just want to go out and see. See if there\'s another way to live."',
            quoteAuthor: '— Like A Rolling Stone'
        }
    };

    // 切换至电影详情页
 function showFilmDetail(filmId) {
    const film = filmsData[filmId];
    if (!film) return;

    const stillsHtml = film.stills.map(src => `
        <div class="gallery-img">
            <img src="${src}" alt="Still" onerror="this.parentElement.style.display='none'">
        </div>
    `).join('');

    // 判断是否为春潮，添加特定类名
    const posterClass = (filmId === 'springtide') ? 'poster-shift-down' : '';

    const detailHtml = `
        <div class="film-detail-card">
            <div class="film-detail-header">
                <div class="film-poster-large">
                    <img src="${film.poster}" alt="${film.title}" class="${posterClass}" onerror="this.src='https://via.placeholder.com/400x600/1a2a40/d4af7a?text='+'${film.title.replace(/ /g,'+')}">
                </div>
                <div class="film-intro">
                    <h2>${film.title}</h2>
                    <div class="film-meta-large">${film.year} · Directed by ${film.director}</div>
                    <div class="departure-route-large">
                        <div class="route-item"><span class="label">FROM</span><span class="value">${film.from}</span></div>
                        <div class="route-item"><span class="label">TO</span><span class="value">${film.to}</span></div>
                    </div>
                </div>
            </div>
            <div class="film-synopsis-full">${film.synopsis}</div>
            <div class="quote-block">
                <p>${film.quote}</p>
                <div class="quote-author">${film.quoteAuthor}</div>
            </div>
            <div class="film-gallery">
                ${stillsHtml}
            </div>
        </div>
    `;
    filmDetailContainer.innerHTML = detailHtml;
    homeView.classList.add('hidden');
    filmView.classList.remove('hidden');
    filmView.style.setProperty('--bg-image', `url('${film.bgPoster}')`);
    window.scrollTo(0, 0);
    window.location.hash = filmId;
}

    // 返回主页
    function showHome() {
        homeView.classList.remove('hidden');
        filmView.classList.add('hidden');
        window.location.hash = '';
    }

    // 事件监听
    document.querySelectorAll('.film-ticket').forEach(ticket => {
        ticket.addEventListener('click', (e) => {
            const filmId = ticket.dataset.film;
            showFilmDetail(filmId);
        });
    });

    backBtn.addEventListener('click', showHome);

    window.addEventListener('popstate', () => {
        const hash = window.location.hash.slice(1);
        if (hash && filmsData[hash]) {
            showFilmDetail(hash);
        } else {
            showHome();
        }
    });

    if (window.location.hash) {
        const hash = window.location.hash.slice(1);
        if (filmsData[hash]) showFilmDetail(hash);
    }

    const tickets = document.querySelectorAll('.ticket-card');
    tickets.forEach((t, i) => {
        t.style.opacity = '0';
        t.style.transition = 'opacity 0.6s ease, transform 0.5s ease';
        setTimeout(() => t.style.opacity = '1', i * 80);
    });
});