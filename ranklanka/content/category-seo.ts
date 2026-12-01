export type CategorySeoGuide={
  title:string;description:string;intro:string;how:string;limit:string;
  faq:[string,string][];
};
export const categorySeo:Record<string,CategorySeoGuide>={
  "tiktok": {
    "title": "Sri Lankan TikTok Accounts and Creators",
    "description": "Browse source-linked Sri Lankan TikTok creators and organisations in education, music, media, tourism and business. Find published profile links without invented follower ranks.",
    "intro": "Find selected Sri Lankan TikTok creators, educators, music publishers, small businesses and public-facing organisations. Use topic filters and published cross-check sources to find an account. The source may be a brand website, its video channel, a public account hub or a third-party profile directory; it is not proof of platform verification.",
    "how": "Open the TikTok profile, compare the account details with a link published by the organisation, and check recent posts for relevance. Usernames and profile ownership can change, so a saved link alone is not proof of ongoing authenticity.",
    "limit": "No TikTok API follower figures or comparable engagement data are integrated into RankLanka. The entries are alphabetical reference links rather than a list of the most-followed Sri Lankan TikTok accounts.",
    "faq": [
      [
        "Are these the most-followed TikTok accounts in Sri Lanka?",
        "No. RankLanka has not collected comparable current follower figures for these accounts, so it does not assign popularity ranks."
      ],
      [
        "How can I check whether a TikTok account is official?",
        "Check the account link on an organisation's website or established video channel. A third-party public creator directory may provide a lead but does not guarantee the TikTok account's current ownership or verification badge."
      ]
    ]
  },
  "facebook": {
    "title": "Sri Lankan Facebook Pages Directory",
    "description": "Explore source-linked Sri Lankan Facebook creators, educators, artists, small brands and public organisations with topic filters. No invented follower rankings.",
    "intro": "Find selected Sri Lankan Facebook pages for creators, music, education, news, tourism, government and small brands. Browse by topic or search a name. Each editorial reference has a published cross-check source; it may not establish current platform ownership or verification. These entries are not ranked by audience or engagement.",
    "how": "Use the linked website, publisher's content channel or public creator directory to cross-check a Facebook page. Examine recent posts and account details. A third-party listing is not proof of an official platform badge or current ownership.",
    "limit": "The directory does not receive live Facebook followers, likes, reach or other page analytics. It therefore cannot establish which Sri Lankan Facebook page is the biggest or most engaging.",
    "faq": [
      [
        "Does a page's position represent its Facebook popularity?",
        "No. Pages are sorted alphabetically for navigation, not by followers or engagement."
      ],
      [
        "Can a listed Facebook page change its address?",
        "Yes. Page names and usernames may change. Check the organisation's own site for an up-to-date link."
      ]
    ]
  },
  "instagram": {
    "title": "Sri Lankan Instagram Profiles Directory",
    "description": "Find selected Instagram profiles for Sri Lankan sportspeople and organisations, and learn how to verify social account links.",
    "intro": "This directory provides starting links to public Instagram profiles associated with Sri Lankan sportspeople and public organisations. It is designed for finding original profiles rather than comparing personal popularity.",
    "how": "Visit a profile and cross-check the account against other sources linked to that person or organisation. A profile may be renamed or replaced; the link's presence in an independent directory is not itself an identity guarantee.",
    "limit": "RankLanka does not import Instagram followers or engagement rates, so these entries are not a verified Instagram ranking.",
    "faq": [
      [
        "Are these Sri Lanka's most popular Instagram accounts?",
        "No. They are selected public reference profiles. A complete comparison would require a current, consistent dataset."
      ],
      [
        "Are Instagram verification badges confirmed here?",
        "No. Review the live platform profile and independent official cross-links instead."
      ]
    ]
  },
  "gaming": {
    "title": "Sri Lanka Gaming and Esports Organisations",
    "description": "Browse Sri Lankan gaming communities, esports organisations, competitions and event sources.",
    "intro": "Find organisations and community sites connected to competitive gaming in Sri Lanka, including esports events and gaming communities. These links are useful for discovering event announcements and organisations involved in the local scene.",
    "how": "Check the official site for upcoming tournaments, game titles, entry rules and whether events are online or in person. Participation requirements, dates and fees may change, so confirm directly with organisers.",
    "limit": "The list does not rank gaming organisations or players by earnings, audience size or tournament performance. It is a directory of reference sources.",
    "faq": [
      [
        "Does this list rank Sri Lankan esports teams?",
        "No. Team rankings need verified results across comparable tournaments and a published scoring system."
      ],
      [
        "Where can I find Sri Lankan gaming events?",
        "Use the linked event organisers and associations, then confirm the current schedule on their own websites."
      ]
    ]
  },
  "celebrities": {
    "title": "Sri Lankan Celebrities and Public Figures",
    "description": "Find selected public profiles and official websites for Sri Lankan entertainers, musicians and sports personalities.",
    "intro": "This directory connects visitors to selected public figures from Sri Lankan entertainment and sport. It includes official websites where available and public-profile references for discovering their work.",
    "how": "Prefer personal or artist websites for authoritative information about releases and appearances. For social accounts, use cross-links and check the platform profile before assuming a username is current.",
    "limit": "Celebrity fame, influence and popularity cannot be derived from the small set of links here. RankLanka does not assign numerical celebrity ranks.",
    "faq": [
      [
        "Who is the most famous celebrity in Sri Lanka?",
        "This directory cannot answer that without defining a fair metric and gathering suitable evidence."
      ],
      [
        "Does inclusion mean a person endorses RankLanka?",
        "No. The links are provided for navigation and do not imply a relationship or endorsement."
      ]
    ]
  },
  "music": {
    "title": "Sri Lankan Singers and Music Websites",
    "description": "Discover Sri Lankan singers, artists, music studios and organisations through original music and artist websites.",
    "intro": "Explore a selection of Sri Lankan singers, musical groups and music-related organisations using their own websites. The directory helps listeners find official release information and artist profiles.",
    "how": "Look at an artist's website for official releases, announcements and links to their music services. Music catalogues may be hosted on other platforms, so follow the artist's published links.",
    "limit": "There is no integrated chart methodology or streaming-count dataset for this category. This directory does not determine the most-streamed song or top singer in Sri Lanka.",
    "faq": [
      [
        "Is this a Sri Lankan top music chart?",
        "No. It is a reference directory, not a chart based on streams, sales or radio plays."
      ],
      [
        "How do I find an artist's genuine music page?",
        "Start from the artist's own website and use the outbound links they publish."
      ]
    ]
  },
  "sports": {
    "title": "Sri Lankan Sports Bodies and Official Sources",
    "description": "Find official Sri Lankan sports organisations for cricket, athletics, esports and Olympic information.",
    "intro": "This directory gathers selected organisations that publish Sri Lankan sports news, event details and national sporting information. Visitors can find original announcements instead of relying on unsourced score tables.",
    "how": "Use an official sporting body for rules, fixtures and selection announcements relevant to its sport. For live results, verify the event date and official reporting source.",
    "limit": "Sports teams and athletes are not ranked here; sports-specific rankings depend on the governing body's rules, season and competition.",
    "faq": [
      [
        "Are these Sri Lanka's best sports teams?",
        "No. These links are organisations and information sources, not a league or athlete performance ranking."
      ],
      [
        "Where can I check official cricket information?",
        "The Sri Lanka Cricket link provides the governing body's own news and information."
      ]
    ]
  },
  "universities": {
    "title": "Universities in Sri Lanka — Official Websites",
    "description": "Explore selected Sri Lankan universities with links to official academic, admissions and faculty information.",
    "intro": "This directory links to selected universities in Sri Lanka so students can navigate to institutional information. Official university pages are useful starting points for checking faculties, qualifications and admissions.",
    "how": "Compare the programme offered, entry requirements, recognition, fees where relevant, course format and campus location using each institution's current information. Contact the university for decisions involving applications or payments.",
    "limit": "This is not a university quality ranking. Teaching quality, research output, graduate outcomes and accreditation require separate, comparable evidence.",
    "faq": [
      [
        "Is this a list of the best universities in Sri Lanka?",
        "No. Universities are presented alphabetically as reference links without an overall score."
      ],
      [
        "Where should I confirm university admission requirements?",
        "Use the university's official admissions pages and the relevant government admissions authority."
      ]
    ]
  },
  "schools": {
    "title": "Sri Lankan Schools — School Websites",
    "description": "Browse selected Sri Lankan schools and their official websites for information about school activities and contacts.",
    "intro": "This directory provides links to selected Sri Lankan school websites. Parents, students and alumni can use them to look for school announcements, activities and contact details.",
    "how": "Confirm current admissions information, official notices, term schedules and office details directly with the school or the education authority. Public school sites may update at different intervals.",
    "limit": "There is no fair, verified comparison of exam performance or school quality in this directory. Inclusion does not imply a school is better than others.",
    "faq": [
      [
        "Are the listed schools the highest-ranking schools in Sri Lanka?",
        "No. This is a small reference directory, not a national performance league table."
      ],
      [
        "Can I apply to a school using these links?",
        "Check the individual school and relevant education authority for the current application process."
      ]
    ]
  },
  "companies": {
    "title": "Sri Lankan Companies — Official Company Sites",
    "description": "Find Sri Lankan company websites for corporate information, products, services and published announcements.",
    "intro": "This directory links to selected companies operating in Sri Lanka across different business sectors. An organisation's own website can help visitors locate services, corporate disclosures and official contact channels.",
    "how": "When comparing companies, first decide which sector and metric are relevant. Revenue, market value, employee count and customer satisfaction measure different things, and not all companies publish comparable figures.",
    "limit": "RankLanka does not currently collect audited financial data, market capitalisation or live consumer ratings for these companies. This page does not order them by business performance.",
    "faq": [
      [
        "Is this the list of Sri Lanka's biggest companies?",
        "No. A size ranking would require a named metric, period and reliable comparable dataset."
      ],
      [
        "Can I rely on a company description for investment decisions?",
        "No. Review the company's published financial statements and other authoritative information before financial decisions."
      ]
    ]
  },
  "hotels": {
    "title": "Hotels in Sri Lanka — Official Hotel Websites",
    "description": "Browse selected hotels in Sri Lanka and follow property websites for room details, facilities and booking information.",
    "intro": "This directory lists selected hotel properties in Sri Lanka with links to their own websites. The goal is to help travellers reach the original property information rather than reproduce changing rates.",
    "how": "Use each hotel's official site to check room types, accessibility, facilities, location and booking terms. Rates and availability can change quickly; always confirm for your specific dates.",
    "limit": "No guest-rating aggregation, price comparison or booking availability data is integrated. The hotels are not ranked by price, luxury, service or reviews.",
    "faq": [
      [
        "Are these the highest-rated hotels in Sri Lanka?",
        "No. RankLanka does not maintain a comparable current guest review dataset."
      ],
      [
        "Can I book a hotel through RankLanka?",
        "No. Follow the property's website and confirm availability and terms with the provider."
      ]
    ]
  },
  "restaurants": {
    "title": "Restaurants in Sri Lanka — Official Sites",
    "description": "Discover selected Sri Lankan restaurants through their official sites for menus, locations and contact information.",
    "intro": "This directory points to selected restaurants in Sri Lanka with links to their own information pages. It is a starting point for checking cuisine, location and contact details rather than a crowd-sourced review platform.",
    "how": "Use the restaurant's website or its current published channels to confirm opening hours, menu details, dietary options and whether advance reservations are accepted. Availability can vary by day.",
    "limit": "There are no verified review scores, current reservation slots or comparable meal prices in this directory. It is not a ranking of the best restaurants in Sri Lanka.",
    "faq": [
      [
        "Which restaurant ranks number one here?",
        "None. The entries are alphabetical and no independent food quality score is provided."
      ],
      [
        "Does this site confirm a restaurant is open now?",
        "No. Check the venue's own current opening information before travelling."
      ]
    ]
  },
  "apps": {
    "title": "Sri Lankan Apps and Digital Services",
    "description": "Find selected mobile apps and digital services used in Sri Lanka, with provider links and usage guidance.",
    "intro": "Browse links to app providers offering transport, payments, bookings and other digital services in Sri Lanka. The directory helps visitors find an original product source without claiming to measure app popularity.",
    "how": "Download apps from the official provider's linked store pages. Before using payments or providing personal data, verify the publisher, app permissions, service region and applicable fees.",
    "limit": "RankLanka has not collected consistent app downloads, store ratings or active-user counts; entries are not a top-apps ranking.",
    "faq": [
      [
        "Are these Sri Lanka's most downloaded apps?",
        "No. This is a list of selected provider references rather than a download chart."
      ],
      [
        "Where should I install an app from?",
        "Use the provider's official website and the legitimate app store listing it links to."
      ]
    ]
  },
  "websites": {
    "title": "Sri Lankan Websites — Official Links Directory",
    "description": "Explore selected Sri Lankan websites for tourism, sport, higher education and services, with clearly separated demo scoreboards.",
    "intro": "This directory links to selected official websites serving people in Sri Lanka. Visitors can use it to locate original information sources in several subject areas.",
    "how": "Check a website's domain, HTTPS address and information source before sharing personal details. Official portals are better starting points for policy, course and service information than third-party summaries.",
    "limit": "The directory does not measure website traffic or popularity. The site's separate demonstration scoreboard uses synthetic figures that must not be interpreted as real traffic ranks.",
    "faq": [
      [
        "Does RankLanka know the most visited Sri Lankan websites?",
        "No. We do not have verified comparable website traffic measurements at present."
      ],
      [
        "How is the website directory different from the demo scoreboard?",
        "The directory links to real information sources; the demo uses explicitly simulated scoring data for demonstration only."
      ]
    ]
  }
};
