const CATEGORIES = [
  {
    id: "dev", emoji: "💻", name: "科技与开发", desc: "开源社区 · 编程学习 · 开发者工具",
    sites: [
      { name: "GitHub", desc: "全球最大开源代码托管平台", icon: "🐙", url: "https://github.com" },
      { name: "Stack Overflow", desc: "程序员问答社区", icon: "🧑‍💻", url: "https://stackoverflow.com" },
      { name: "MDN", desc: "Web 开发权威文档", icon: "📘", url: "https://developer.mozilla.org" },
      { name: "LeetCode", desc: "算法刷题练习平台", icon: "🧩", url: "https://leetcode.com" },
      { name: "CodePen", desc: "前端代码在线编辑分享", icon: "✒️", url: "https://codepen.io" },
      { name: "DevDocs", desc: "多语言 API 文档聚合", icon: "📚", url: "https://devdocs.io" },
    ],
  },
  {
    id: "life", emoji: "🌿", name: "生活百科", desc: "生活技巧 · 经验分享 · 实用知识",
    sites: [
      { name: "知乎", desc: "高质量问答社区", icon: "🧠", url: "https://zhihu.com" },
      { name: "维基百科", desc: "自由开放的百科全书", icon: "🌐", url: "https://zh.wikipedia.org" },
      { name: "豆瓣", desc: "书影音评分与社区", icon: "📖", url: "https://douban.com" },
      { name: "少数派", desc: "高效工作与数字生活指南", icon: "⚙️", url: "https://sspai.com" },
    ],
  },
  {
    id: "learn", emoji: "📚", name: "学习资源", desc: "在线课程 · 知识平台 · 教育工具",
    sites: [
      { name: "Bilibili", desc: "海量学习与娱乐视频", icon: "📺", url: "https://bilibili.com" },
      { name: "中国大学MOOC", desc: "高校精品在线课程", icon: "🎓", url: "https://icourse163.org" },
      { name: "Coursera", desc: "全球名校在线课程", icon: "🏛️", url: "https://coursera.org" },
      { name: "Khan Academy", desc: "免费通识教育平台", icon: "🏫", url: "https://khanacademy.org" },
      { name: "CS自学指南", desc: "计算机科学自学路线", icon: "🗺️", url: "https://csdiy.wiki" },
    ],
  },
  {
    id: "game", emoji: "🎮", name: "娱乐游戏", desc: "在线小游戏 · 休闲娱乐",
    sites: [
      { name: "Steam", desc: "全球最大的游戏平台", icon: "🎯", url: "https://store.steampowered.com" },
      { name: "小霸王", desc: "经典红白机游戏合集", icon: "🕹️", url: "https://yikm.net" },
      { name: "CrazyGames", desc: "免费在线小游戏", icon: "👾", url: "https://crazygames.com" },
      { name: "Pokemon Showdown", desc: "宝可梦对战模拟器", icon: "⚡", url: "https://play.pokemonshowdown.com" },
    ],
  },
  {
    id: "video", emoji: "🎬", name: "影视动漫", desc: "在线观影 · 动漫追番",
    sites: [
      { name: "豆瓣电影", desc: "电影评分与影评", icon: "🎞️", url: "https://movie.douban.com" },
      { name: "IMDb", desc: "全球影视资料库", icon: "⭐", url: "https://imdb.com" },
      { name: "樱花动漫", desc: "动漫追番资源站", icon: "🌸", url: "https://yinghuacd.com" },
      { name: "Dailymotion", desc: "在线视频分享平台", icon: "🎥", url: "https://dailymotion.com" },
    ],
  },
  {
    id: "rec", emoji: "⭐", name: "推荐网站", desc: "精选优质导航与资源站点",
    sites: [
      { name: "TrySites", desc: "好用的网站推荐平台", icon: "💎", url: "https://trysites.com" },
      { name: "Product Hunt", desc: "每日新锐产品发现", icon: "🚀", url: "https://producthunt.com" },
      { name: "酷站推荐", desc: "优秀网站设计欣赏", icon: "🎨", url: "https://awwwards.com" },
    ],
  },
];
