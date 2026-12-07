/* News Bundle — news sources.
   Each source: id, name, mono (short letters for the round badge), group, site (domain),
   url (homepage), feed (RSS address, optional), paid (true for subscription papers).
   If a source has no feed, or its feed fails, News Bundle reads its headlines through
   Google News using the site's domain. */

const GROUPS = {
  US: 'United States',
  UK: 'Britain & Ireland',
  CA: 'Canada',
  AU: 'Australia & New Zealand',
  IN: 'India',
  WORLD: 'World News',
  GOOD: 'Good News',
  BIZ: 'Money & Business',
  HEALTH: 'Health, Science & Aging',
  CHECK: 'Fact Checking',
  SPORT: 'Sports',
  FAITH: 'Faith & Values',
  PAID: 'Subscription Newspapers'
};

const SOURCES = [
  // ---------- United States ----------
  { id: 'ap', name: 'AP News', mono: 'AP', group: 'US', site: 'apnews.com', url: 'https://apnews.com' },
  { id: 'reuters', name: 'Reuters', mono: 'R', group: 'US', site: 'reuters.com', url: 'https://www.reuters.com' },
  { id: 'npr', name: 'NPR', mono: 'NPR', group: 'US', site: 'npr.org', url: 'https://www.npr.org', feed: 'https://feeds.npr.org/1001/rss.xml' },
  { id: 'pbs', name: 'PBS NewsHour', mono: 'PBS', group: 'US', site: 'pbs.org/newshour', url: 'https://www.pbs.org/newshour', feed: 'https://www.pbs.org/newshour/feeds/rss/headlines' },
  { id: 'cbs', name: 'CBS News', mono: 'CBS', group: 'US', site: 'cbsnews.com', url: 'https://www.cbsnews.com', feed: 'https://www.cbsnews.com/latest/rss/main' },
  { id: 'abc', name: 'ABC News', mono: 'ABC', group: 'US', site: 'abcnews.go.com', url: 'https://abcnews.go.com', feed: 'https://abcnews.go.com/abcnews/topstories' },
  { id: 'nbc', name: 'NBC News', mono: 'NBC', group: 'US', site: 'nbcnews.com', url: 'https://www.nbcnews.com', feed: 'https://feeds.nbcnews.com/nbcnews/public/news' },
  { id: 'cnn', name: 'CNN', mono: 'CNN', group: 'US', site: 'cnn.com', url: 'https://www.cnn.com' },
  { id: 'fox', name: 'Fox News', mono: 'FOX', group: 'US', site: 'foxnews.com', url: 'https://www.foxnews.com', feed: 'https://moxie.foxnews.com/google-publisher/latest.xml' },
  { id: 'usatoday', name: 'USA Today', mono: 'USA', group: 'US', site: 'usatoday.com', url: 'https://www.usatoday.com' },
  { id: 'yahoo', name: 'Yahoo News', mono: 'Y!', group: 'US', site: 'news.yahoo.com', url: 'https://news.yahoo.com', feed: 'https://news.yahoo.com/rss/' },
  { id: 'csm', name: 'Christian Science Monitor', mono: 'CSM', group: 'US', site: 'csmonitor.com', url: 'https://www.csmonitor.com', feed: 'https://rss.csmonitor.com/feeds/all' },
  { id: 'hill', name: 'The Hill', mono: 'HILL', group: 'US', site: 'thehill.com', url: 'https://thehill.com', feed: 'https://thehill.com/feed/' },
  { id: 'axios', name: 'Axios', mono: 'AX', group: 'US', site: 'axios.com', url: 'https://www.axios.com', feed: 'https://api.axios.com/feed/' },
  { id: 'politico', name: 'Politico', mono: 'POL', group: 'US', site: 'politico.com', url: 'https://www.politico.com', feed: 'https://rss.politico.com/politics-news.xml' },
  { id: 'nypost', name: 'New York Post', mono: 'NYP', group: 'US', site: 'nypost.com', url: 'https://nypost.com', feed: 'https://nypost.com/feed/' },
  { id: 'washex', name: 'Washington Examiner', mono: 'WE', group: 'US', site: 'washingtonexaminer.com', url: 'https://www.washingtonexaminer.com', feed: 'https://www.washingtonexaminer.com/feed/' },
  { id: 'newsweek', name: 'Newsweek', mono: 'NW', group: 'US', site: 'newsweek.com', url: 'https://www.newsweek.com' },
  { id: 'time', name: 'TIME', mono: 'TIME', group: 'US', site: 'time.com', url: 'https://time.com' },
  { id: 'voa', name: 'Voice of America', mono: 'VOA', group: 'US', site: 'voanews.com', url: 'https://www.voanews.com' },
  { id: 'propublica', name: 'ProPublica', mono: 'PP', group: 'US', site: 'propublica.org', url: 'https://www.propublica.org', feed: 'https://www.propublica.org/feeds/propublica/main' },
  { id: 'guardianus', name: 'The Guardian US', mono: 'G', group: 'US', site: 'theguardian.com/us-news', url: 'https://www.theguardian.com/us', feed: 'https://www.theguardian.com/us-news/rss' },

  // ---------- Britain & Ireland ----------
  { id: 'bbc', name: 'BBC News', mono: 'BBC', group: 'UK', site: 'bbc.co.uk/news', url: 'https://www.bbc.co.uk/news', feed: 'https://feeds.bbci.co.uk/news/rss.xml' },
  { id: 'guardian', name: 'The Guardian', mono: 'G', group: 'UK', site: 'theguardian.com', url: 'https://www.theguardian.com/uk', feed: 'https://www.theguardian.com/uk/rss' },
  { id: 'independent', name: 'The Independent', mono: 'IND', group: 'UK', site: 'independent.co.uk', url: 'https://www.independent.co.uk', feed: 'https://www.independent.co.uk/news/rss' },
  { id: 'sky', name: 'Sky News', mono: 'SKY', group: 'UK', site: 'news.sky.com', url: 'https://news.sky.com', feed: 'https://feeds.skynews.com/feeds/rss/home.xml' },
  { id: 'itv', name: 'ITV News', mono: 'ITV', group: 'UK', site: 'itv.com/news', url: 'https://www.itv.com/news' },
  { id: 'rte', name: 'RTÉ News', mono: 'RTÉ', group: 'UK', site: 'rte.ie', url: 'https://www.rte.ie/news/', feed: 'https://www.rte.ie/feeds/rss/?index=/news/' },

  // ---------- Canada ----------
  { id: 'cbc', name: 'CBC News', mono: 'CBC', group: 'CA', site: 'cbc.ca', url: 'https://www.cbc.ca/news', feed: 'https://www.cbc.ca/webfeed/rss/rss-topstories' },
  { id: 'ctv', name: 'CTV News', mono: 'CTV', group: 'CA', site: 'ctvnews.ca', url: 'https://www.ctvnews.ca' },
  { id: 'global', name: 'Global News', mono: 'GN', group: 'CA', site: 'globalnews.ca', url: 'https://globalnews.ca', feed: 'https://globalnews.ca/feed/' },

  // ---------- Australia & New Zealand ----------
  { id: 'abcau', name: 'ABC News Australia', mono: 'ABC', group: 'AU', site: 'abc.net.au/news', url: 'https://www.abc.net.au/news', feed: 'https://www.abc.net.au/news/feed/51120/rss.xml' },
  { id: 'sbs', name: 'SBS News', mono: 'SBS', group: 'AU', site: 'sbs.com.au/news', url: 'https://www.sbs.com.au/news', feed: 'https://www.sbs.com.au/news/feed' },
  { id: 'guardianau', name: 'Guardian Australia', mono: 'G', group: 'AU', site: 'theguardian.com/australia-news', url: 'https://www.theguardian.com/au', feed: 'https://www.theguardian.com/australia-news/rss' },
  { id: 'rnz', name: 'RNZ News', mono: 'RNZ', group: 'AU', site: 'rnz.co.nz', url: 'https://www.rnz.co.nz/news', feed: 'https://www.rnz.co.nz/rss/national.xml' },
  { id: 'stuff', name: 'Stuff', mono: 'S', group: 'AU', site: 'stuff.co.nz', url: 'https://www.stuff.co.nz' },

  // ---------- India ----------
  { id: 'toi', name: 'Times of India', mono: 'TOI', group: 'IN', site: 'timesofindia.indiatimes.com', url: 'https://timesofindia.indiatimes.com', feed: 'https://timesofindia.indiatimes.com/rssfeedstopstories.cms' },
  { id: 'hindu', name: 'The Hindu', mono: 'TH', group: 'IN', site: 'thehindu.com', url: 'https://www.thehindu.com', feed: 'https://www.thehindu.com/news/feeder/default.rss' },

  // ---------- World ----------
  { id: 'bbcworld', name: 'BBC World', mono: 'BBC', group: 'WORLD', site: 'bbc.co.uk/news/world', url: 'https://www.bbc.co.uk/news/world', feed: 'https://feeds.bbci.co.uk/news/world/rss.xml' },
  { id: 'aje', name: 'Al Jazeera English', mono: 'AJ', group: 'WORLD', site: 'aljazeera.com', url: 'https://www.aljazeera.com', feed: 'https://www.aljazeera.com/xml/rss/all.xml' },
  { id: 'dw', name: 'DW News', mono: 'DW', group: 'WORLD', site: 'dw.com/en', url: 'https://www.dw.com/en', feed: 'https://rss.dw.com/rdf/rss-en-all' },
  { id: 'f24', name: 'France 24', mono: 'F24', group: 'WORLD', site: 'france24.com/en', url: 'https://www.france24.com/en/', feed: 'https://www.france24.com/en/rss' },
  { id: 'euronews', name: 'Euronews', mono: 'EU', group: 'WORLD', site: 'euronews.com', url: 'https://www.euronews.com', feed: 'https://www.euronews.com/rss' },
  { id: 'conversation', name: 'The Conversation', mono: 'TC', group: 'WORLD', site: 'theconversation.com', url: 'https://theconversation.com', feed: 'https://theconversation.com/us/articles.atom' },

  // ---------- Good News ----------
  { id: 'gnn', name: 'Good News Network', mono: 'GNN', group: 'GOOD', site: 'goodnewsnetwork.org', url: 'https://www.goodnewsnetwork.org', feed: 'https://www.goodnewsnetwork.org/feed/' },
  { id: 'positive', name: 'Positive News', mono: 'PN', group: 'GOOD', site: 'positive.news', url: 'https://www.positive.news', feed: 'https://www.positive.news/feed/' },

  // ---------- Money & Business ----------
  { id: 'cnbc', name: 'CNBC', mono: 'CNBC', group: 'BIZ', site: 'cnbc.com', url: 'https://www.cnbc.com', feed: 'https://www.cnbc.com/id/100003114/device/rss/rss.html' },
  { id: 'marketwatch', name: 'MarketWatch', mono: 'MW', group: 'BIZ', site: 'marketwatch.com', url: 'https://www.marketwatch.com', feed: 'https://feeds.content.dowjones.io/public/rss/mw_topstories' },
  { id: 'kiplinger', name: 'Kiplinger', mono: 'KIP', group: 'BIZ', site: 'kiplinger.com', url: 'https://www.kiplinger.com' },

  // ---------- Health, Science & Aging ----------
  { id: 'aarp', name: 'AARP News', mono: 'AARP', group: 'HEALTH', site: 'aarp.org', url: 'https://www.aarp.org' },
  { id: 'kff', name: 'KFF Health News', mono: 'KFF', group: 'HEALTH', site: 'kffhealthnews.org', url: 'https://kffhealthnews.org', feed: 'https://kffhealthnews.org/feed/' },
  { id: 'sciencedaily', name: 'ScienceDaily', mono: 'SD', group: 'HEALTH', site: 'sciencedaily.com', url: 'https://www.sciencedaily.com', feed: 'https://www.sciencedaily.com/rss/top.xml' },
  { id: 'nasa', name: 'NASA', mono: 'NASA', group: 'HEALTH', site: 'nasa.gov', url: 'https://www.nasa.gov', feed: 'https://www.nasa.gov/feed/' },

  // ---------- Fact Checking ----------
  { id: 'factcheck', name: 'FactCheck.org', mono: 'FC', group: 'CHECK', site: 'factcheck.org', url: 'https://www.factcheck.org', feed: 'https://www.factcheck.org/feed/' },
  { id: 'apfact', name: 'AP Fact Check', mono: 'AP', group: 'CHECK', site: 'apnews.com/hub/ap-fact-check', url: 'https://apnews.com/hub/ap-fact-check' },
  { id: 'snopes', name: 'Snopes', mono: 'SN', group: 'CHECK', site: 'snopes.com', url: 'https://www.snopes.com' },

  // ---------- Sports ----------
  { id: 'espn', name: 'ESPN', mono: 'ESPN', group: 'SPORT', site: 'espn.com', url: 'https://www.espn.com', feed: 'https://www.espn.com/espn/rss/news' },
  { id: 'bbcsport', name: 'BBC Sport', mono: 'BBC', group: 'SPORT', site: 'bbc.co.uk/sport', url: 'https://www.bbc.co.uk/sport', feed: 'https://feeds.bbci.co.uk/sport/rss.xml' },

  // ---------- Faith & Values ----------
  { id: 'rns', name: 'Religion News Service', mono: 'RNS', group: 'FAITH', site: 'religionnews.com', url: 'https://religionnews.com', feed: 'https://religionnews.com/feed/' },
  { id: 'deseret', name: 'Deseret News', mono: 'DN', group: 'FAITH', site: 'deseret.com', url: 'https://www.deseret.com' },

  // ---------- Subscription newspapers (sign in once on the paper's own site) ----------
  { id: 'nyt', name: 'The New York Times', mono: 'NYT', group: 'PAID', paid: true, site: 'nytimes.com', url: 'https://www.nytimes.com', feed: 'https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml' },
  { id: 'wsj', name: 'The Wall Street Journal', mono: 'WSJ', group: 'PAID', paid: true, site: 'wsj.com', url: 'https://www.wsj.com', feed: 'https://feeds.content.dowjones.io/public/rss/RSSWorldNews' },
  { id: 'wapo', name: 'The Washington Post', mono: 'WP', group: 'PAID', paid: true, site: 'washingtonpost.com', url: 'https://www.washingtonpost.com', feed: 'https://feeds.washingtonpost.com/rss/national' },
  { id: 'atlantic', name: 'The Atlantic', mono: 'ATL', group: 'PAID', paid: true, site: 'theatlantic.com', url: 'https://www.theatlantic.com', feed: 'https://www.theatlantic.com/feed/all/' },
  { id: 'newyorker', name: 'The New Yorker', mono: 'NYer', group: 'PAID', paid: true, site: 'newyorker.com', url: 'https://www.newyorker.com', feed: 'https://www.newyorker.com/feed/news' },
  { id: 'economist', name: 'The Economist', mono: 'ECO', group: 'PAID', paid: true, site: 'economist.com', url: 'https://www.economist.com' },
  { id: 'ft', name: 'Financial Times', mono: 'FT', group: 'PAID', paid: true, site: 'ft.com', url: 'https://www.ft.com', feed: 'https://www.ft.com/rss/home' },
  { id: 'bloomberg', name: 'Bloomberg', mono: 'BBG', group: 'PAID', paid: true, site: 'bloomberg.com', url: 'https://www.bloomberg.com' },
  { id: 'latimes', name: 'Los Angeles Times', mono: 'LAT', group: 'PAID', paid: true, site: 'latimes.com', url: 'https://www.latimes.com' },
  { id: 'bostonglobe', name: 'The Boston Globe', mono: 'BG', group: 'PAID', paid: true, site: 'bostonglobe.com', url: 'https://www.bostonglobe.com' },
  { id: 'chitrib', name: 'Chicago Tribune', mono: 'CT', group: 'PAID', paid: true, site: 'chicagotribune.com', url: 'https://www.chicagotribune.com' },
  { id: 'natreview', name: 'National Review', mono: 'NR', group: 'PAID', paid: true, site: 'nationalreview.com', url: 'https://www.nationalreview.com', feed: 'https://www.nationalreview.com/feed/' },
  { id: 'times', name: 'The Times (London)', mono: 'TT', group: 'PAID', paid: true, site: 'thetimes.com', url: 'https://www.thetimes.com' },
  { id: 'telegraph', name: 'The Telegraph', mono: 'TEL', group: 'PAID', paid: true, site: 'telegraph.co.uk', url: 'https://www.telegraph.co.uk', feed: 'https://www.telegraph.co.uk/rss.xml' },
  { id: 'globemail', name: 'The Globe and Mail', mono: 'G&M', group: 'PAID', paid: true, site: 'theglobeandmail.com', url: 'https://www.theglobeandmail.com' },
  { id: 'smh', name: 'Sydney Morning Herald', mono: 'SMH', group: 'PAID', paid: true, site: 'smh.com.au', url: 'https://www.smh.com.au' },
  { id: 'australian', name: 'The Australian', mono: 'AUS', group: 'PAID', paid: true, site: 'theaustralian.com.au', url: 'https://www.theaustralian.com.au' }
];

/* Suggested favorites shown during setup, by home region */
const STARTERS = {
  US: ['ap', 'npr', 'fox', 'cbs', 'abc', 'nbc', 'pbs', 'cnn', 'usatoday', 'aarp', 'nyt', 'wsj'],
  UK: ['bbc', 'guardian', 'sky', 'independent', 'itv', 'rte', 'telegraph', 'times'],
  CA: ['cbc', 'ctv', 'global', 'globemail', 'ap', 'bbcworld'],
  AU: ['abcau', 'sbs', 'guardianau', 'rnz', 'smh', 'australian'],
  IN: ['toi', 'hindu', 'bbcworld', 'reuters', 'aje'],
  WORLD: ['bbcworld', 'reuters', 'ap', 'aje', 'dw', 'f24']
};

/* ---------- Podcasts (latest episode plays right in the app) ---------- */
const PODCASTS = [
  { id: 'upfirst', name: 'Up First', by: 'NPR', mono: 'NPR', about: 'The 3 biggest stories every morning, in about 15 minutes.', feed: 'https://feeds.npr.org/510318/podcast.xml', url: 'https://www.npr.org/podcasts/510318/up-first' },
  { id: 'nprnow', name: 'NPR News Now', by: 'NPR', mono: 'NPR', about: 'A five-minute newscast, updated every hour.', feed: 'https://feeds.npr.org/500005/podcast.xml', url: 'https://www.npr.org/podcasts/500005/npr-news-now' },
  { id: 'daily', name: 'The Daily', by: 'The New York Times', mono: 'NYT', about: 'One big story, told well, each weekday.', feed: 'https://feeds.simplecast.com/54nAGcIl', url: 'https://www.nytimes.com/column/the-daily' },
  { id: 'newshour', name: 'PBS NewsHour – Full Show', by: 'PBS', mono: 'PBS', about: 'The whole evening news program, as audio.', feed: 'https://www.pbs.org/newshour/feeds/rss/podcasts/show', url: 'https://www.pbs.org/newshour/podcasts' },
  { id: 'bbcglobal', name: 'Global News Podcast', by: 'BBC World Service', mono: 'BBC', about: 'World news twice a day from the BBC.', feed: 'https://podcasts.files.bbci.co.uk/p02nq0gn.rss', url: 'https://www.bbc.co.uk/programmes/p02nq0gn/episodes/downloads' },
  { id: 'consider', name: 'Consider This', by: 'NPR', mono: 'NPR', about: 'One story, and why it matters, in 15 minutes.', feed: 'https://feeds.npr.org/510355/podcast.xml', url: 'https://www.npr.org/podcasts/510355/consider-this' },
  { id: 'whatsnews', name: "What's News", by: 'The Wall Street Journal', mono: 'WSJ', about: 'Business and world headlines, morning and evening.', feed: 'https://video-api.wsj.com/podcast/rss/wsj/whats-news', url: 'https://www.wsj.com/podcasts/whats-news' },
  { id: 'focus', name: 'Today in Focus', by: 'The Guardian', mono: 'G', about: 'One story from the Guardian, each weekday.', feed: 'https://www.theguardian.com/news/series/todayinfocus/podcast.xml', url: 'https://www.theguardian.com/news/series/todayinfocus' },
  { id: 'postreports', name: 'Post Reports', by: 'The Washington Post', mono: 'WP', about: 'The daily podcast of the Washington Post.', feed: 'https://podcast.posttv.com/itunes/post-reports.xml', url: 'https://www.washingtonpost.com/podcasts/post-reports/' },
  { id: 'frontburner', name: 'Front Burner', by: 'CBC', mono: 'CBC', about: "Canada's daily news podcast.", feed: 'https://www.cbc.ca/podcasting/includes/frontburner.xml', url: 'https://www.cbc.ca/listen/cbc-podcasts/209-front-burner' },
  { id: 'foxrundown', name: 'The Fox News Rundown', by: 'Fox News', mono: 'FOX', about: 'The day’s top stories from Fox News Radio.', url: 'https://podcasts.apple.com/us/search?term=Fox%20News%20Rundown' },
  { id: 'starthere', name: 'Start Here', by: 'ABC News', mono: 'ABC', about: 'The day’s top stories in 20 minutes.', url: 'https://podcasts.apple.com/us/search?term=Start%20Here%20ABC%20News' },
  { id: 'morningwire', name: 'Morning Wire', by: 'The Daily Wire', mono: 'MW', about: 'A quick morning news roundup.', url: 'https://podcasts.apple.com/us/search?term=Morning%20Wire' }
];

/* ---------- Radio ---------- */
const RADIO = [
  { id: 'bbcws', name: 'BBC World Service', mono: 'BBC', about: 'Live world news, around the clock.', stream: 'https://stream.live.vc.bbcmedia.co.uk/bbc_world_service', url: 'https://www.bbc.co.uk/sounds/play/live:bbc_world_service' },
  { id: 'npr', name: 'NPR – your local station', mono: 'NPR', about: 'Find and listen to your public radio station.', url: 'https://www.npr.org/stations/' },
  { id: 'cspanradio', name: 'C-SPAN Radio', mono: 'CSP', about: 'Congress and public affairs, live.', url: 'https://www.c-span.org/radio/' },
  { id: 'foxradio', name: 'Fox News Radio', mono: 'FOX', about: 'Live news on the hour.', url: 'https://radio.foxnews.com/' },
  { id: 'bloombergradio', name: 'Bloomberg Radio', mono: 'BBG', about: 'Live business news.', url: 'https://www.bloomberg.com/audio' },
  { id: 'cbcradio', name: 'CBC Radio One', mono: 'CBC', about: 'Live from Canada.', url: 'https://www.cbc.ca/listen/live-radio' },
  { id: 'abcrn', name: 'ABC Radio National', mono: 'ABC', about: 'Live from Australia.', url: 'https://www.abc.net.au/listen/live/radionational' },
  { id: 'rnzlive', name: 'RNZ National', mono: 'RNZ', about: 'Live from New Zealand.', url: 'https://www.rnz.co.nz/live' },
  { id: 'rte1', name: 'RTÉ Radio 1', mono: 'RTÉ', about: 'Live from Ireland.', url: 'https://www.rte.ie/radio/radio1/' },
  { id: 'tunein', name: 'More news stations', mono: 'FM', about: 'Hundreds of news radio stations on TuneIn.', url: 'https://tunein.com/radio/News-c57922/' }
];

/* ---------- Free TV news (live) ---------- */
const TV = [
  { name: 'ABC News Live', mono: 'ABC', about: 'Free 24-hour news', url: 'https://abcnews.go.com/Live' },
  { name: 'CBS News 24/7', mono: 'CBS', about: 'Free 24-hour news', url: 'https://www.cbsnews.com/live/' },
  { name: 'NBC News NOW', mono: 'NBC', about: 'Free 24-hour news', url: 'https://www.nbcnews.com/now' },
  { name: 'PBS NewsHour', mono: 'PBS', about: 'Full evening newscasts', url: 'https://www.pbs.org/newshour/video' },
  { name: 'LiveNOW from FOX', mono: 'FOX', about: 'Free live coverage', url: 'https://www.livenowfox.com/live' },
  { name: 'NewsNation', mono: 'NN', about: 'Live news', url: 'https://www.newsnationnow.com/live/' },
  { name: 'C-SPAN', mono: 'CSP', about: 'Congress, live and unedited', url: 'https://www.c-span.org/networks/' },
  { name: 'Fox Weather', mono: 'WX', about: 'Free live weather', url: 'https://www.foxweather.com/live' },
  { name: 'Bloomberg TV', mono: 'BBG', about: 'Live business news', url: 'https://www.bloomberg.com/live' },
  { name: 'Sky News', mono: 'SKY', about: 'Live from Britain', url: 'https://news.sky.com/watch-live' },
  { name: 'Al Jazeera English', mono: 'AJ', about: 'Live world news', url: 'https://www.aljazeera.com/live' },
  { name: 'France 24 English', mono: 'F24', about: 'Live world news', url: 'https://www.france24.com/en/live' },
  { name: 'DW News', mono: 'DW', about: 'Live from Germany, in English', url: 'https://www.dw.com/en/live-tv/s-100825' },
  { name: 'Euronews', mono: 'EU', about: 'Live from Europe', url: 'https://www.euronews.com/live' },
  { name: 'Pluto TV News', mono: 'TV', about: 'Free news channels, no sign-up', url: 'https://pluto.tv/live-tv' }
];

/* ---------- YouTube news channels ---------- */
const YOUTUBE = [
  { name: 'PBS NewsHour', mono: 'PBS', handle: 'PBSNewsHour' },
  { name: 'NBC News', mono: 'NBC', handle: 'NBCNews' },
  { name: 'CBS News', mono: 'CBS', handle: 'CBSNews' },
  { name: 'ABC News', mono: 'ABC', handle: 'ABCNews' },
  { name: 'Fox News', mono: 'FOX', handle: 'FoxNews' },
  { name: 'CNN', mono: 'CNN', handle: 'CNN' },
  { name: '60 Minutes', mono: '60', handle: '60minutes' },
  { name: 'Associated Press', mono: 'AP', handle: 'AssociatedPress' },
  { name: 'Reuters', mono: 'R', handle: 'Reuters' },
  { name: 'LiveNOW from FOX', mono: 'LN', handle: 'LiveNOWFOX' },
  { name: 'C-SPAN', mono: 'CSP', handle: 'CSPAN' },
  { name: 'BBC News', mono: 'BBC', handle: 'BBCNews' },
  { name: 'Sky News', mono: 'SKY', handle: 'SkyNews' },
  { name: 'CBC News', mono: 'CBC', handle: 'CBCNews' },
  { name: 'ABC News Australia', mono: 'ABC', handle: 'abcnewsaustralia' },
  { name: 'Al Jazeera English', mono: 'AJ', handle: 'aljazeeraenglish' },
  { name: 'DW News', mono: 'DW', handle: 'dwnews' },
  { name: 'Bloomberg Television', mono: 'BBG', handle: 'BloombergTelevision' }
];
