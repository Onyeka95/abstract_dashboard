//LandingPage
// ---------- NAV DATA ----------
const navData = {
  logo: "/images/abstract_logo.jpg",
  links: [
    { name: "About", link: "#about" },
    { name: "Team", link: "#team" },
    { name: "Projects", link: "#projects" },
    { name: "How to Engage", link: "#engage" }
  ],
  button: "Abstract"
};

// ---------- HERO DATA ----------
const heroData = {
  title: "Building The Future of Web3",
  description: `Abstract is an Ethereum Layer 2 (L2) network primarily focused on
  optimizing the consumer experience by offering the simplest onboarding,
  top-tier applications, and the most cohesive ecosystem in crypto.`,
  buttons: [
    { text: "Get Started", link: "https://www.abs.xyz" },
    { text: "Explore Docs", link: "https://docs.abs.xyz/overview" }
  ],
  images: [
    "/images/abstract_logo.jpg",
    "/images/coffee.jpg",
    "/images/cygaar.jpg",
    "/images/abstract_logo.jpg"
  ]
};

// ---------- NAV RENDER ----------
document.getElementById("navbar").innerHTML = `
  <div class="bg-green-500 p-5 rounded-[5px]">
    <div class="flex justify-between items-center">
      
      <!-- Logo -->
      <img src="${navData.logo}" class="w-12 h-12 rounded-full" alt="Logo">

      <!-- Desktop Nav -->
      <ul class="hidden md:flex gap-10">
        ${navData.links
          .map(
            item => `
            <li>
              <a href="${item.link}"
                 class="text-white text-lg hover:underline">
                ${item.name}
              </a>
            </li>
          `
          )
          .join("")}
      </ul>

      <!-- Desktop Button -->
      <a href="#"
         class="hidden md:block bg-white px-4 py-2 rounded-[5px] font-semibold">
        ${navData.button}
      </a>

      <!-- Hamburger -->
      <button id="menuBtn" class="md:hidden text-white text-3xl">
        ☰
      </button>
    </div>

    <!-- Mobile Menu -->
    <div id="mobileMenu"
         class="hidden md:hidden mt-5 flex flex-col items-center gap-6 bg-green-600 rounded-lg p-6">
      ${navData.links
      .map(
        item => `
        <a href="${item.link}"
          class="text-white text-lg text-center w-full
                  py-2 rounded-md hover:bg-green-700 transition">
          ${item.name}
        </a>
  `
  )
  .join("")}

      <a href="#" class="bg-white text-green-600 w-full text-center py-2 rounded-md font-semibold">
        ${navData.button}
      </a>
    </div>
  </div>
`;


// ---------- HERO RENDER ----------
document.getElementById("hero").innerHTML = `
  <div class="flex flex-col gap-6 max-w-xl text-center md:text-left">
    <h1 class="text-3xl md:text-5xl font-bold">
      ${heroData.title}
    </h1>

    <p class="text-base md:text-lg text-gray-700">
      ${heroData.description}
    </p>

    <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
      ${heroData.buttons
        .map(
          btn => `
            <a href="${btn.link}"
              target="_blank"
              class="bg-green-500 text-white px-4 py-2 rounded-[5px]
                     hover:bg-green-600 transition text-center">
              ${btn.text}
            </a>
          `
        )
        .join("")}
    </div>
  </div>

  <div class="grid grid-cols-2 gap-3 w-full max-w-md">
    ${heroData.images
      .map(
        img => `
          <img src="${img}"
               class="w-full aspect-square object-cover rounded-[10px]"
               alt="Hero image">
        `
      )
      .join("")}
  </div>
`;

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});


mobileMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});



//Abstract Team
const teamMambers = [
    {
        picture: "/images/LORENZO.jpg",
        nameOfMember: "LORENZO",
        position: "Co-founder & President",
        tweetHandle: "@0xLoMel",
        tweetLink: "https://x.com/0xLoMel"
    }
    ,
    {
        picture: "/images/LucaNetz.jpg",
        nameOfMember: "Luca Netz",
        position: "Co-founder",
        tweetHandle: "@LucaNetz",
        tweetLink: "https://x.com/LucaNetz"
    }
    ,
    {
        picture: "/images/cygaar.jpg",
        nameOfMember: "cygaar",
        position: "Software Engineer",
        tweetHandle: "@0xCygaar",
        tweetLink: "https://x.com/0xCygaar"
    }
    ,
    {
        picture: "/images/Phin.jpg",
        nameOfMember: "Phin",
        position: "Marketing",
        tweetHandle: "@PhinTotten",
        tweetLink: "https://x.com/PhinTotten"
    }
    ,
    {
        picture: "/images/coffee.jpg",
        nameOfMember: "coffee",
        position: "Solidity & Backend dev",
        tweetHandle: "@coffeedev",
        tweetLink: "https://x.com/coffeedev"
    }
    ,
    {
        picture: "/images/Raj.jpg",
        nameOfMember: "Raj",
        position: "Ecosystem Lead",
        tweetHandle: "@RajPatel",
        tweetLink: "https://x.com/RajPatel"
    }
    ,
    {
        picture: "/images/Mason.jpg",
        nameOfMember: "Mason",
        position: "Head of Ecosystem",
        tweetHandle: "@masoncags",
        tweetLink: "https://x.com/masoncags"
    }
    ,
    {
        picture: "/images/Michael Lee.jpg",
        nameOfMember: "Michael Lee",
        position: "Co-inventor",
        tweetHandle: "@CashBowie",
        tweetLink: "https://x.com/CashBowie"
    }
];

const abstractTeam = document.getElementById("teamContainer");

teamMambers.forEach(team => {
  abstractTeam.innerHTML += `
    <div class="bg-white p-5 rounded-lg shadow-[0_0_12px_4px_#f0f0f0] 
                flex flex-col gap-3 
                transition-all duration-200 hover:scale-[1.02] md:hover:scale-[1.03] hover:shadow-md hover:bg-green-50">

      <img src="${team.picture}" alt="${team.nameOfMember}"
           class="w-20 h-20 rounded-[5px] object-cover mx-auto" />

      <h3 class="text-lg font-semibold text-center">${team.nameOfMember}</h3>

      <p class="text-sm text-gray-600 text-center">
        ${team.position}
      </p>

      <a href="${team.tweetLink}" target="_blank"
         class="flex items-center justify-center gap-2 text-gray-700
                hover:text-green-500 transition-colors">

        <img src="images/square-x-twitter-brands-solid-full (1).svg"
             class="w-5 h-5" alt="Twitter" />

        <span>${team.tweetHandle}</span>
      </a>
    </div>
  `;
});

//Projects On Abstract
const projectInfo = [
    {
        image: "/images/Aborean Finance.jpg",
        projectName: "Aborean Finance",
        information: "The liquidity layer of Abstract, built to power seamless swaps, deep incentives, and native DeFi growth.",
        xhandle: "@Aborean",
        xlink: "https://aborean.finance/"
    }
    ,
    {
        image: "/images/Pirate Nation.jpg",
        projectName: "Pirate Nation",
        information: "The high seas’ best roguelite adventure 🌊⚓. Now on @AbstractChain , built by @ProofOfPlay , backed by @a16z .",
        xhandle: "@PirateNation",
        xlink: "https://x.com/PirateNation"
    }
    ,
    {
        image: "/images/Moonsheep.jpg",
        projectName: "Moonsheep",
        information: "To Boldly Go Where No Sheep Has Gone Before 404 nft/meme-coin hybrid on @abstractchain ✳️",
        xhandle: "@moonsheepverse",
        xlink: "https://x.com/moonsheepverse"
    }
    ,
    {
        image: "/images/BEARISH.jpg",
        projectName: "BEARISH",
        information: "The most active builder community on Abstract. ~$100K in hackathon prizes awarded. 100+ apps shipped by holders.",
        xhandle: "@bearish_af",
        xlink: "https://x.com/bearish_af"
    }
    ,
    {
        image: "/images/MYRIAD.jpg",
        projectName: "MYRIAD",
        information: "Converting opinions and information into tradable markets. Predict outcomes across crypto, sports, politics, gaming and more.",
        xhandle: "@MyriadMarkets",
        xlink: "https://x.com/MyriadMarkets"
    }
    ,
    {
        image: "/images/Onchain Heroes.png",
        projectName: "Onchain Heroes",
        information: "The onchain RPG for degens | Now on @AbstractChain",
        xhandle: "@onchainheroes",
        xlink: "https://onchainheroes.xyz/"
    }
    ,
    {
        image: "/images/Kona.png",
        projectName: "Kona",
        information: "The place to trade, earn yield, and explore experimental DeFi on @AbstractChain . Built by @KittyPunchXYZ",
        xhandle: "@KonaDeFi",
        xlink: "https://x.com/KonaDeFi"
    }
    ,
    {
        image: "images/gigaverse.png",
        projectName: "gigaverse",
        information: "n epic crypto game built by @GLHFers , live on @AbstractChain & powered by @ProofofPlay .",
        xhandle: "@playgigaverse",
        xlink: "https://x.com/playgigaverse"
    }
]

const projects = document.getElementById("projectContainer");

projectInfo.forEach(project => {
  projects.innerHTML += `
    <div class="bg-white p-5 rounded-lg shadow-[0_0_12px_4px_#f0f0f0] 
                flex flex-col gap-3 
                transition-all duration-200 hover:scale-[1.03] hover:shadow-md hover:bg-green-50">

      <img src="${project.image}" alt="${project.projectName}"
           class="w-20 h-20 rounded-[5px] object-cover mx-auto" />

      <h3 class="text-lg font-semibold text-center">${project.projectName}</h3>

      <p class="text-sm text-gray-600 text-center">
        ${project.information}
      </p>

      <a href="${project.xlink}" target="_blank"
         class="flex items-center justify-center gap-2 text-gray-700
                hover:text-green-500 transition-colors">

        <img src="images/square-x-twitter-brands-solid-full (1).svg"
             class="w-5 h-5" alt="Twitter" />

        <span>${project.xhandle}</span>
      </a>
    </div>
  `;
});

//How to Engage on Abstract

const cardData = [
    {
        imageurl: "images/abstract_logo.jpg",
        name: "Abstract",
        description: "Earn XP throughout the week by using Abstract, live streaming, and more!",
        twitterHandle: "🔗 Quest",
        twitterLink: "https://portal.abs.xyz/rewards"

    }
    ,
    {
        imageurl: "images/Anatoli Kopadze.jpg",
        name: "Anatoli Kopadze",
        description: "Twitter Guide: More Abstract Badges = Bigger $ABSTRACT Airdrop Want to collect (almost) all of them? I’ll break it down in the simplest way possible. Full step-by-step guide inside",
        twitterHandle: "🔗 Quest",
        twitterLink: "https://x.com/AnatoliKopadze/status/1889327278720479603?s=20"

    }
    ,
    {
        imageurl: "images/Lukas Hüttis.jpg",
        name: "Lukas Hüttis",
        description: "YouTube Abstract Blockchain: Full Guide to Wallet, XP, Badges & Airdrop Rewards",
        twitterHandle: "🔗 Quest",
        twitterLink: "https://youtu.be/gyNcniWZlQU?si=QBVkx8hMf5sH8yyw"
    }
]

const container = document.getElementById("cardContainer");

cardData.forEach(card => {
  container.innerHTML += `
    <div class="bg-white p-5 rounded-lg shadow-[0_0_12px_4px_#f0f0f0] 
                flex flex-col gap-3 
                transition-all duration-200 hover:scale-[1.03] hover:shadow-md hover:bg-green-50">

      <img src="${card.imageurl}" alt="${card.name}"
           class="w-20 h-20 rounded-full object-cover mx-auto" />

      <h3 class="text-lg font-semibold text-center">${card.name}</h3>

      <p class="text-sm text-gray-600 text-center">
        ${card.description}
      </p>

      <a href="${card.twitterLink}" target="_blank"
         class="flex items-center justify-center gap-2 text-gray-700
                hover:text-green-500 transition-colors">

        

        <span>${card.twitterHandle}</span>
      </a>
    </div>
  `;
});

//footer
const footerData = {
  logo: "/images/Abstract_LogoLockup_OffWhite.png",
  description: `Abstract is the L2 built for the next <br> generation of consumer crypto`,
  navLinks: [
    { name: "About", link: "#about" },
    { name: "Team", link: "#team" },
    { name: "Projects", link: "#projects" },
    { name: "How to Engage", link: "#engage" }
  ],
  builder: {
    name: "@akeyno_innocent",
    link: "https://x.com/akeyno_innocent",
    avatar: "/images/solace avater1.jpg"
  }
};

const footer = document.getElementById("footer");

footer.innerHTML = `
  <div class="upper_footer flex flex-col md:flex-row md:justify-between md:items-center gap-6">
    
    <div class="footer_writeup flex flex-col gap-2">
      <img src="${footerData.logo}" class="w-40" alt="Logo">
      <p class="text-white">
        ${footerData.description}
      </p>
    </div>

    <ul class="flex flex-col md:flex-row gap-4 md:gap-10 text-center">
      ${footerData.navLinks
        .map(
          item => `
          <li>
            <a href="${item.link}"
               class="text-white text-lg hover:underline">
              ${item.name}
            </a>
          </li>
        `
        )
        .join("")}
    </ul>

  </div>

  <div class="lower_footer flex flex-col items-center md:items-end gap-2">
    

    <div class="flex items-center gap-2">

        <a href="${footerData.builder.link}"
         target="_blank"
         class="text-white hover:underline transition">
        ${footerData.builder.name}
      </a>
        
      <img src="${footerData.builder.avatar}"
           class="w-10 h-10 rounded-full"
           alt="Builder avatar">

      
    </div>
  </div>
`;


