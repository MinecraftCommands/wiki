// Syntax highlighting
Prism.languages.mcfunction = {
  'comment': { pattern: /^#.*/m, greedy: true },
  'angle-word': { pattern: /<[\w_]+>/, greedy: true },
  'run-command': {
    pattern: /\brun\s+\b[a-zA-Z_][\w]*\b/,
    inside: {
      'keyword': /\brun\b/,
      'command': /\b[a-zA-Z_][\w]*\b/
    },
    greedy: true
  },
  'command': { pattern: /^\s*\b[a-zA-Z_][\w]*\b/m, greedy: true },
  'macro': { pattern: /(^\$)|\$\([a-zA-Z_][\w]*\)/m, greedy: true },
  'fakeplayer': { pattern: /([#\$][a-zA-Z_][\w]*)/, greedy: true },
  'resource': { pattern: /#?\b[a-z0-9_.-]+:[a-z0-9_./-]+\b/i },
  'property': { pattern: /\b[a-zA-Z_][\w]*=/, greedy: true },
  'string': { pattern: /"(?:\\.|[^"\\])*"/, greedy: true },
  'boolean': /\b(?:true|false)\b/,
  'number': /\b-?\d+(?:\.\d+)?\b/,
  'punctuation': /[{}\[\](),.:]/,
  'selector': { pattern: /@(s|n|a|e|p|r|initiator)\b/, greedy: true },
  'operator': { pattern: /[=+\-*/%]=?|!=|<|>|<=|>=|\^/, greedy: true },
  'coordinate': { pattern: /[~\^]-?\d*(?:\.\d+)?/, greedy: true },
  'nbt': { pattern: /[\{\}][^{}]*[\{\}]?|[\[\]][^\[\]]*[\[\]]?/, greedy: true },
  'nbtpath': { pattern: /\b[a-zA-Z_][\w]*(?:\.[a-zA-Z_][\w]*)+\b/, greedy: true },
  'uuid': { pattern: /\b[0-9a-f]+(?:-[0-9a-f]+){4,4}\b/i, greedy: true },
};
Prism.highlightAll();

// Dark mode
let isDarkMode = localStorage.getItem("minecraftcommandswiki_darkmode") !== null;
function switchTheme() {
  isDarkMode = !isDarkMode;
  reloadTheme()
  const btn = document.querySelector('.dark-mode-button');
  if (btn) {btn.setAttribute('aria-pressed', String(isDarkMode)); btn.ariaLabel = "Toggle dark mode"}
}
function reloadTheme() {
  document.body.classList.toggle("dark-mode", isDarkMode);
  if (isDarkMode) localStorage.setItem("minecraftcommandswiki_darkmode", "true");
    else localStorage.removeItem("minecraftcommandswiki_darkmode");
  document.querySelector(".dark-mode-button")?.setAttribute("aria-pressed", isDarkMode);
}

document.addEventListener("DOMContentLoaded", function () {
  reloadTheme()

  // Generate Table of Contents
  const h1s = document.querySelectorAll("h1");
  if (h1s.length >= 2) {
    const headings = [];
    lastH1 = h1s[1]
    let next = lastH1.nextElementSibling;
    while (next) {
      if (/H[2-6]/.test(next.tagName)) { headings.push(next); }
      next = next.nextElementSibling;
    }
    if (headings.length) {
      const toc = [];
      const stack = [{ level: 1, children: toc }];

      headings.forEach(h => {
          const level = +h.tagName[1];
          const li = { text: h.innerText, href: `#${h.id}`, children: [] };

          while (stack.at(-1).level >= level) stack.pop();
          stack.at(-1).children.push(li);
          stack.push({ level, children: li.children });
      });

      const toHTML = items => `<ul>${items.map(item =>
          `<li><a class="toc-link" href="${item.href}">${item.text}</a>` +
          (item.children.length ? toHTML(item.children) : "") +
          `</li>`
      ).join("")}</ul>`;

      const nav = document.createElement("nav");
      nav.setAttribute("aria-label", "Table of contents");
      nav.innerHTML = toHTML(toc);
      nav.insertAdjacentHTML("beforeend", '<div id="main-content"></div>');

      h1s[1].after(nav);

      if (window.location.pathname.startsWith("/wiki/bcquestions") || window.location.pathname.startsWith("/bcquestions")) {
      nav.insertAdjacentHTML("beforebegin", `<div class="edition-notice">
          <strong>Bedrock Edition article</strong>
          <p>
              You are viewing the Bedrock Edition version of this article.
              Looking for Java Edition?
              <a href="#" onclick="window.location.href = window.location.pathname.replace( '/bcquestions', '/questions' );">Switch to Java Edition →</a>
          </p>
      </div>
      `);
      } else if (window.location.pathname.startsWith("/wiki/questions") || window.location.pathname.startsWith("/questions")) {
        nav.insertAdjacentHTML("beforebegin", `<div class="edition-notice">
          <strong>Java Edition article</strong>
          <p>
              You are viewing the Java Edition version of this article.
              Looking for Bedrock Edition?
              <a href="#" onclick="window.location.href = window.location.pathname.replace( '/questions', '/bcquestions' );">Switch to Bedrock Edition →</a>
          </p>
      </div>
      `);
      }
    }
  }

  const bedrockIrrelevantNotice = document.querySelector("#bedrock-irrelevant");
  bedrockIrrelevantNotice?.insertAdjacentHTML("beforebegin", `<div class="edition-notice">
        <strong>Irrelevant Article for Bedrock Edition</strong>
        <p>
            This article is irrelevant for this version of the game.
            Either this is easily accomplishable and does not require workarounds unlike in Java Edition,
            or it is completely impossible (like modifying NBT).
            <a href="#" onclick="window.location.href = window.location.pathname.replace( '/bcquestions', '/questions' );">Switch to Java Edition →</a>
        </p>
    </div>
    `);
  if (document.querySelector("#java-irrelevant")) {
    window.location.href = window.location.pathname.replace('/questions', '/bcquestions');
  };

  // emoji index
  var emojis = {
    "any": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_any.png",
    "boolean": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_boolean.png",
    "byte": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_byte.png",
    "byte_array": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_byte_array.png",
    "double": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_double.png",
    "float": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_float.png",
    "int": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_int.png",
    "int_array": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_int_array.png",
    "list": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_list.png",
    "long": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_long.png",
    "long_array": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_long_array.png",
    "short": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_short.png",
    "string": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_string.png",
    "struct": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/bots/emojis/mcdoc_struct.png",
    "armor_stand": "https://minecraft.wiki/images/EntitySprite_armor-stand.png",
    "aoe": "https://minecraft.wiki/images/EntitySprite_area-effect-cloud.png",
    "area_effect_cloud": "https://minecraft.wiki/images/EntitySprite_area-effect-cloud.png",
    "fireball": "https://minecraft.wiki/images/EntitySprite_fireball.png",
    "command_block": "https://minecraft.wiki/images/BlockSprite_command-block.png",
    "chain_command_block": "https://minecraft.wiki/images/BlockSprite_chain-command-block.png",
    "repeating_command_block": "https://minecraft.wiki/images/BlockSprite_repeating-command-block.png",
    "command_blocks": "https://minecraft.wiki/images/BlockSprite_all-command-blocks.png",
    "folder": "https://minecraft.wiki/images/File_directory.png",
    "file": "https://minecraft.wiki/images/File_file.png",
    "steve": "https://minecraft.wiki/images/EntitySprite_steve.png",
    "player": "https://minecraft.wiki/images/EntitySprite_steve.png",
    "minecraftcommands": "https://raw.githubusercontent.com/MinecraftCommands/discord-server-assets/refs/heads/main/logos/default_static.png",
    "json": "https://json.com/public/apple-touch-icon-precomposed.png",
  };

  var regex = /:([a-z0-9_+-]+):/gi;
  document.querySelectorAll("p, h1, h2, h3, h4, h5, h6, a, td, li, strong, b, em, th").forEach(function (p) {
    p.innerHTML = p.innerHTML.replace(regex, function (m, name) {
      var src = emojis[name.toLowerCase()];
      if (!src) return m;
      return '<img class="emoji" alt="" aria-hidden="true" loading="lazy" src="' + src + '">';
    });
  });
  document.body.insertAdjacentHTML("afterbegin", `
    <button class="dark-mode-button" aria-label="Toggle dark mode" onclick="switchTheme()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5"/>
            <path d="M12 1v3m0 16v3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M1 12h3m16 0h3M4.2 19.8l2.1-2.1m11.4-11.4 2.1-2.1"/>
        </svg>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>
        </svg>
    </button>
  `);

  const articles = [
    {
      section: "Items",
      links: [
        { text: "Detect an item", id: "detectitem", keywords: "detectitem item inventory items slot hotbar ground dropped detect detecting check find presence held equipped container chest specific item holding wearing" },
        { text: "Custom item tags", id: "customitemtag", keywords: "customitemtag custom item tag identify distinguish unique data NBT components custom data marker identifier attribute" },
        { text: "Count items", id: "amountitems", keywords: "amountitems count items amount quantity number exact stack inventory how many item count selector" },
        { text: "Detect item clicks", id: "itemclick", keywords: "itemclick right click left click use item interact interaction click detect detecting mouse button carrot on a stick warped fungus fishing rod" },
        { text: "Modify inventory items", id: "modifyinventory", keywords: "modifyinventory modify edit change replace update remove give set item inventory slot hotbar player items NBT components" },
        { text: "Custom crafting", id: "customcrafting", keywords: "customcrafting custom crafting recipe recipes crafting table furnace smithing create modify ingredients output result craft" },
        { text: "Create a shop", id: "shop", keywords: "shop store buy sell purchase price currency money economy trading trade merchant coins points item exchange marketplace" }
      ]
    },
    {
      section: "Scores",
      links: [
        { text: "Random numbers", id: "randomnumber", keywords: "randomnumber random number numbers generate rng randomizer chance probability percentage dice roll range minimum maximum scoreboard" },
        { text: "Transfer NBT and scores", id: "nbttransfer", keywords: "nbttransfer nbt scoreboard scorebaord score transfer convert data storage read write store result entity block values Java", exclusive: "java" },
        { text: "Compare scores", id: "scorecompare", keywords: "scorecompare compare scores scoreboard scorebaord equal equals greater less bigger smaller higher lower match comparison operation if score matches" },
        { text: "Find entities with matching scores", id: "findsamescoreentity", keywords: "findsamescoreentity find entity entities same score matching matching equal value another entity player selector compare scoreboard scoreboardid playerid" },
        { text: "Move to score coordinates", id: "movetoscore", keywords: "movetoscore teleport summon move position coordinates X Y Z scoreboard scorebaord score stored location variables entity player" },
        { text: "Detect score changes", id: "changeofscore", keywords: "changeofscore detect detecting score change scoreboard scorebaord changed increase decrease increment decrement value difference update detect when score changes" },
        { text: "Link entities with scoreboards", id: "linkentity", keywords: "linkentity link connect associate entities scoreboard scorebaord identifier unique id uuid relationship pair match identify reference scoreboardid playerid" },
        { text: "Find highest / lowest score", id: "highestscore", keywords: "highestscore highest lowest score maximum minimum max min top ranking leaderboard best worst largest smallest compare players entities" }
      ]
    },
    {
      section: "Players",
      links: [
        { text: "Run commands once per player", id: "runonce", keywords: "runonce execute command once one time per player only once trigger first time enter area condition repeat repeating prevent multiple executions" },
        { text: "Target players in areas", id: "areas", keywords: "areas area region zone radius distance coordinates position inside outside between points cuboid box sphere rectangle select players nearby" },
        { text: "Target players by height", id: "heighttest", keywords: "heighttest height y level coordinate altitude elevation above below higher lower underground surface sky vertical position" },
        { text: "Detect player deaths", id: "playerdeaths", keywords: "playerdeaths player death die died dead dying detect detecting killed respawn death counter lives scoreboard scorebaord" },
        { text: "Detect player kills", id: "playerkills", keywords: "playerkills player kill kills killed killing murder combat PvP entity mob player death count scoreboard scorebaord attacker victim" },
        { text: "Detect player joining", id: "playerjoin", keywords: "playerjoin player join joining joined login log in first join new player connect enter world server detect player connection" },
        { text: "Store and restore inventories", id: "storeinventory", keywords: "storeinventory save load backup restore inventory inventories items contents player inventory storage copy duplicate remember keep preserve reset" },
        { text: "Detect what a player looks at", id: "lookat", keywords: "lookat look at looking target view sight direction raycast crosshair cursor aimed facing pointed entity block position detect" },
        { text: "Detect player movement", id: "movement", keywords: "movement move moving walk walking run sprint sneak sneaking crouch crawl crawling swimming sleeping detect player position rotation" }
      ]
    },
    {
      section: "Conditions",
      links: [
        { text: "Use conditions with functions", id: "functionconditions", keywords: "functionconditions if else condition conditional logic function functions execute run when unless check test true false execute if execute unless" },
        { text: "Detect unsuccessful commands", id: "blockinvert", keywords: "blockinvert failed failure unsuccessful command error detect detecting command result success unsuccessful invert unless execute store success" },
        { text: "Count matching entities", id: "numplayers", keywords: "numplayers count entities players number amount quantity how many exactly at least at most minimum maximum selector matches number of entities" },
        { text: "Check if it's day or night", id: "timecheck", keywords: "timecheck day ngiht time check gametime daytime nighttime noon midnight dark sunrise sunset sun moon dusk dawn" }
      ]
    },
    {
      section: "Entities",
      links: [
        { text: "Make mobs attack", id: "angermob", keywords: "angermob mob attack angry anger hostile target aggro aggressive AI fight player another mob entity provoke" },
        { text: "Shoot projectiles towards where a player looks", id: "shootfacing", keywords: "shootfacing shoot projectile projectiles arrow arrows fire launch throw facing direction look at aim crosshair player rotation velocity snowball trident" },
        { text: "Detect mob deaths", id: "mobdeaths", keywords: "mobdeaths mob death entity die died killed killing detect detecting monster creature kill counter scoreboard" },
        { text: "Make hostile mobs friendly", id: "hostilefriendly", keywords: "mobdeaths hostile mobs friendly passive peaceful neutral disable aggression attack AI PvP player versus prevent mobs attacking" },
        { text: "Configure NPC dialogues", id: "npc", keywords: "npc dialogue dialogues dialog conversation text interaction interact multiple options choices button villager Bedrock non player character", exclusive: "bedrock" },
        { text: "Hit detection", id: "hitdetection", keywords: "hitdetection hit damage attack combat strike melee punch hurt entity player collision damaged knockback victim attacker detect detecting" },
        { text: "Manipulate player motion", id: "playermotion", keywords: "playermotion player motion velocity speed movement playerdata apply impulse jump pad jumpad nbt" }
      ]
    },
    {
      section: "Miscellaneous",
      links: [
        { text: "Delay commands", id: "blockdelay", keywords: "blockdelay delay wait timer time schedule ticks seconds command later pause cooldown countdown interval repeating delayed execution" },
        { text: "Point a compass towards a player", id: "compasstoplayer", keywords: "compasstoplayer compass point towards player location tracking navigation direction target lodestone position follow coordinates" },
        { text: "Create a scoreboard ID system", id: "linkentity", keywords: "linkentity scoreboard scorebaord id system unique identifier UUID entity identification link connect pair reference distinguish identify scoreid" },
        { text: "Raycasting", id: "raycast", keywords: "raycast raycasting ray cast raycast line of sight trace direction look looking detect detecting blocks entities hitbox distance beam laser projectile crosshair" },
        { text: "Create circles", id: "makecircle", keywords: "makecircle circle circles sphere geometry shape radius diameter circumference round circular blocks particles entities coordinates mathematical generation" },
        { text: "Add custom commands", id: "customcommands", keywords: "customcommands custom command commands create own command syntax trigger alias function execute command parser command system arguments input" },
        { text: "Get player username", id: "getusername", keywords: "getusername username player name get retrieve read display name identity uuid player profile name getplayername" },
        { text: "Create player storages", id: "playerstorage", keywords: "playerstorage scorebaord scoreboard player storage id playerstore database playerid perplayerstorage" }
      ]
    },
    {
      section: "What is...",
      links: [
        { text: "Fake players", id: "fakeplayer", keywords: "fakeplayer fake player fake players scoreboard dummy player imaginary player offline player entity score holder name" },
        { text: "Ranges (..)", id: "range", keywords: "range ranges .. two dots double dot dots minimum maximum between from to interval selector score range number syntax" },
        { text: "Command context", id: "commandcontext", keywords: "commandcontext command context execution context executor position rotation direction origin source entity at positioned as facing anchored execute command runs" },
        { text: "Escaping", id: "escaping", keywords: "escape escaping special characters quotes quotation marks backslash slash string json text syntax characters spaces quotation escape sequence" },
        { text: "NBT paths", id: "nbtpath", keywords: "nbtpath nbt path paths data get modify merge remove compound list array tag nested values access read write JSON data structure Java", exclusive: "java" },
        { text: "Output log", id: "outputlog", keywords: "outputlog log content contentlog enable latest console prism multimc aternos modrinth lunar badlion feather mclo gs logs outputlogs logger error debug", exclusive: "java" }
      ]
    },
    {
      section: "1.12 and below",
      links: [
        { text: "Select entities with multiple scoreboard tags", id: "multipletags", keywords: "multipletags multiple tags scoreboard entity selector select entities several tags 1.12 old versions tag filtering java", exclusive: "java" },
        { text: "Tag entities found with selectors", id: "tagentity", keywords: "tagentity tag entity entities selector target targets select find detect detecting scoreboard tags" }
      ]
    }
  ];

  if (["/wiki/questions/", "/questions/", "/wiki/bcquestions/", "/bcquestions","/wiki/questions", "/questions", "/wiki/bcquestions", "/bcquestions"].includes(location.pathname)) {
    const links = articles.flatMap(section => section.links);
    document.querySelectorAll("a:not(.toc-link)").forEach(link => {
      const article = links.find(article => link.href.includes(article.id));
      if (article) link.dataset.keywords = article.keywords;
    });

    const searchContainer = document.createElement("div");
    searchContainer.ariaLabel = "Search articles"
    searchContainer.classList.add("search-container");

    const searchBox = Object.assign(document.createElement("input"), {
      type: "search",
      placeholder: "Search articles...",
      value: new URLSearchParams(location.search).get("q") || ""
    });

    const url = new URL(location.href);
    url.searchParams.delete('q');
    history.replaceState({}, '', url);

    searchBox.addEventListener("input", search);
    const endOfArticle = document.querySelector("#end-of-article");
    const skipWords = ["a", "an", "the", "and", "in", "at", "of", "into", "to", "on", "for", "from", "by", "with", "without", "is", "are", "was", "were", "be", "been", "do", "does", "did", "how", "what", "when", "where", "which", "who", "can", "could", "would", "should", "it", "its", "this", "that", "these", "those", "your", "their", "you", "they", "as", "or", "but", "if", "than", "then", "some", "any", "each", "every", "my", "our", "your", "please", "pls", "just", "method", "thing", "help", "tutorial", "command", "datapack", "datapacks", "minecraft", "example", "commandblock", "syntax", "cmd", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "snapshot", "snapshots", "article", "version", "bedrock", "java", "edition"];

    function search() {
      function showNormalPage(showNav=true) {
        if (showNav) document.querySelectorAll("nav, .edition-notice, h2, h3").forEach(el => el.hidden = false);
        if (endOfArticle) endOfArticle.hidden = true
        document.querySelectorAll("a:not(.toc-link):not(.link-override):not([href*='github.com']):not([href*='minecraft.wiki']):not([href*='wiki.bedrock.dev'])").forEach((el) => {
          el.hidden = false
          if (el._br) {
            el.after(el._br);
            delete el._br;
          }
        })
      }
      let words = searchBox.value.trim().toLowerCase().split(/[\s\p{P}]+/u).filter(Boolean);
      if (words.length < 1 || (words[0] === "" && words.length < 2)) return showNormalPage()
      words = words.filter(word => !skipWords.includes(word));
      if (words.length < 1) return showNormalPage(false)

      document.querySelectorAll("nav, .edition-notice, h2, h3").forEach(el => el.hidden = true);
      if (endOfArticle) endOfArticle.hidden = false
      document.querySelectorAll("a:not(.toc-link):not(.link-override):not([href*='github.com']):not([href*='minecraft.wiki']):not([href*='wiki.bedrock.dev'])").forEach(el => {
        const matches = words.every(word =>
            (el.textContent + " " + (el.dataset.keywords || "")).toLowerCase().includes(word)
        );
        el.hidden = !matches;
        if (matches && el._br) {
            el.after(el._br);
            delete el._br;
        } else if (!matches && el.nextElementSibling?.tagName === "BR") {
            el._br = el.nextElementSibling;
            el._br.remove();
        }
      });
    }

    searchContainer.appendChild(searchBox);
    lastH1.insertAdjacentElement("afterend", searchContainer);
    search()
  } else {
    const sidebarButton = document.createElement("button");
    sidebarButton.className = "wiki-sidebar";
    sidebarButton.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
    const sidebar = document.createElement("div");
    sidebar.classList.add("sidebar");
    document.body.prepend(sidebar);

    addEventListener("resize", () => { if (window.innerWidth < 1500) { sidebar.hidden = true } else { sidebar.hidden = false } })
    if (window.innerWidth < 1500) { sidebar.hidden = true } else { sidebar.hidden = false }
    articles.forEach(section => {
      const sectionElement = document.createElement("div");
      sectionElement.className = "sidebar-section";

      const title = document.createElement("div");
      title.className = "sidebar-section-title";
      title.textContent = section.section;

      sectionElement.appendChild(title);

      section.links.forEach(link => {
        const a = document.createElement("a");
        a.href = window.location.pathname.includes("/bcquestions/")
          ? "/wiki/bcquestions/" + link.id
          : "/wiki/questions/" + link.id;
        a.textContent = link.text;

        if (window.location.pathname === link.url) {
          a.classList.add("active");
          a.setAttribute("aria-current", "page");
        }
        sectionElement.appendChild(a);
      });
      sidebar.appendChild(sectionElement);
    });
    sidebarButton.addEventListener("click", () => {
      sidebar.hidden = !sidebar.hidden
    })
    document.body.prepend(sidebarButton);
    document.body.insertAdjacentHTML('afterbegin', `<a href="#main-content" class="skip-link">Skip to content</a>`);
    document.querySelectorAll('a[href^="http"]:not([href*="minecraftcommands.github.io"])').forEach(el => el.target = "_blank")
  }
});