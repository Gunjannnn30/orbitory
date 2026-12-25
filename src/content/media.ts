/**
 * Orbitory Verified Media & Attribution Registry
 *
 * Every photograph below is downloaded locally into `public/media/companies/`
 * from Wikimedia Commons under a verified open license (CC0, CC BY, or CC BY-SA).
 * Both the web story reader and PDFKit generator consume this single source.
 */

export interface CompanyPhoto {
  id: string;
  src: string; // public URL path, e.g. "/media/companies/zomato/hq.jpg"
  width: number;
  height: number;
  alt: string;
  caption: string;
  role: "Founder / Leadership" | "Headquarters / Context" | "Product / Fleet" | "Delivery / Operations";
  creator: string;
  license: string;
  licenseUrl: string;
  date: string;
  sourceUrl: string;
}

export interface NasaBackdrop {
  id: string;
  title: string;
  creditLabel: string;
  disclaimer: string;
  sourceUrl: string;
  videoUrl: string;
  posterUrl: string;
  credits: string;
}

export const NASA_BACKDROPS: Record<"universe" | "system", NasaBackdrop> = {
  universe: {
    id: "svs-14950",
    title: "Flying Through Galaxies",
    creditLabel: "NASA SVS #14950 · Flying Through Galaxies",
    disclaimer: "Public-domain NASA artist's concept visualization (not raw telescope footage).",
    sourceUrl: "https://svs.gsfc.nasa.gov/14950",
    videoUrl:
      "https://assets.science.nasa.gov/content/dam/science/cds/svs/a010000/a014900/a014950/14950_Galaxies_FlyThrough_1080.mp4",
    posterUrl: "/media/nasa-galaxies-poster.jpg",
    credits:
      "Producer: Scott Wiessinger (eMITS); Animator: Adriana Manrique Gutierrez (eMITS); Artistic director: Walt Feimer (eMITS); NASA's Goddard Space Flight Center / Nancy Grace Roman Space Telescope.",
  },
  system: {
    id: "svs-4851",
    title: "Deep Star Maps 2020",
    creditLabel: "NASA SVS #4851 · Deep Star Maps 2020",
    disclaimer: "Public-domain scientific visualization built from Hipparcos/Tycho-2 astronomical star-catalog data.",
    sourceUrl: "https://svs.gsfc.nasa.gov/4851",
    videoUrl:
      "https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a004800/a004851/starmap_2020_tour_1080p30.mp4",
    posterUrl: "/media/nasa-starmap-poster.jpg",
    credits: "Visualization by Ernie Wright, NASA's Scientific Visualization Studio (SVS).",
  },
};

export const COMPANY_PHOTOS: Record<string, CompanyPhoto[]> = {
  zomato: [
    {
      id: "zomato-hq",
      src: "/media/companies/zomato/hq.jpg",
      width: 960,
      height: 711,
      alt: "Eternal Limited headquarters building in Gurugram displaying Zomato and Blinkit signage",
      caption: "Eternal Limited headquarters in Gurugram, showing both the Zomato and Blinkit brands side by side (March 2024).",
      role: "Headquarters / Context",
      creator: "Uttsaav",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      date: "2024-03-03",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Eternal_headquarters.jpg",
    },
    {
      id: "zomato-delivery",
      src: "/media/companies/zomato/delivery.jpg",
      width: 960,
      height: 540,
      alt: "Zomato delivery partner riding a Yulu electric bike in Bengaluru",
      caption: "A Zomato delivery partner on an electric Yulu bike navigating Bengaluru street traffic (no freely licensed portrait of co-founders Deepinder Goyal or Pankaj Chaddah is available on Wikimedia Commons).",
      role: "Delivery / Operations",
      creator: "SerChevalerie",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      date: "2026-01-09",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Zomato_delivery_partner_on_a_Yulu_bike.jpg",
    },
  ],
  swiggy: [
    {
      id: "swiggy-delivery",
      src: "/media/companies/swiggy/delivery.jpg",
      width: 960,
      height: 540,
      alt: "Swiggy delivery partner riding an electric scooter in Bengaluru",
      caption: "A Swiggy delivery partner riding an electric scooter in Bengaluru — the city where Swiggy launched in August 2014 (no freely licensed portrait of the founders is currently available on Wikimedia Commons).",
      role: "Delivery / Operations",
      creator: "SerChevalerie",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      date: "2026-01-09",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Swiggy_delivery_partner.jpg",
    },
  ],
  doordash: [
    {
      id: "doordash-ceo",
      src: "/media/companies/doordash/ceo.jpg",
      width: 960,
      height: 1279,
      alt: "DoorDash co-founder and CEO Tony Xu speaking at TechCrunch Disrupt San Francisco 2018",
      caption: "DoorDash co-founder and CEO Tony Xu speaking onstage at TechCrunch Disrupt San Francisco (September 2018).",
      role: "Founder / Leadership",
      creator: "TechCrunch (photo by Kimberly White)",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      date: "2018-09-05",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:TechCrunch_Disrupt_San_Francisco_2018_-_day_1_(43784924924)_(cropped).jpg",
    },
    {
      id: "doordash-founder",
      src: "/media/companies/doordash/founder.jpg",
      width: 960,
      height: 1440,
      alt: "DoorDash co-founder Andy Fang speaking at Collision 2022 in Toronto",
      caption: "DoorDash co-founder Andy Fang discussing the convenience economy at Collision 2022 in Toronto (June 2022).",
      role: "Founder / Leadership",
      creator: "Collision Conf (photo by Vaughn Ridley)",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      date: "2022-06-22",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Andy_Fang_(52165329831).jpg",
    },
    {
      id: "doordash-delivery",
      src: "/media/companies/doordash/delivery.jpg",
      width: 960,
      height: 540,
      alt: "Los Deliveristas Unidos delivery workers rallying in New York City in November 2024",
      caption: "Los Deliveristas Unidos rally in New York City highlighting courier pay and wage-theft disputes involving delivery platforms (November 2024).",
      role: "Delivery / Operations",
      creator: "Eden, Janine and Jim",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      date: "2024-11-13",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Los_Deliveristas_Unidos_(54138149328).jpg",
    },
  ],
  "uber-eats": [
    {
      id: "uber-eats-robot",
      src: "/media/companies/uber-eats/robot.jpg",
      width: 960,
      height: 1280,
      alt: "Avride autonomous sidewalk delivery robot operating for Uber Eats",
      caption: "An Avride autonomous sidewalk delivery robot operating for Uber Eats — reflecting Uber's asset-light automation partnerships (February 2025).",
      role: "Product / Fleet",
      creator: "Oleg Yunakov",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      date: "2025-02-13",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Avride_Uber_Eats_self-driving_robot_-_01.jpg",
    },
  ],
  deliveroo: [
    {
      id: "deliveroo-founder",
      src: "/media/companies/deliveroo/founder.jpg",
      width: 960,
      height: 1441,
      alt: "Deliveroo co-founder and CEO Will Shu in 2023",
      caption: "Deliveroo co-founder and CEO Will Shu during a visit to the European Commission in Brussels (September 2023).",
      role: "Founder / Leadership",
      creator: "European Commission (Lukasz Kobus)",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      date: "2023-09-27",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Will_Shu_-_2023_(cropped).jpg",
    },
    {
      id: "deliveroo-cyclist",
      src: "/media/companies/deliveroo/cyclist.jpg",
      width: 960,
      height: 960,
      alt: "Deliveroo bicycle courier in London, United Kingdom",
      caption: "A Deliveroo bicycle courier carrying the signature thermal box on a London street (April 2016).",
      role: "Delivery / Operations",
      creator: "Môsieur J. [version 9.1]",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      date: "2016-04-10",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:A_Deliveroo_cyclist_in_London,_UK.jpg",
    },
  ],
  uber: [
    {
      id: "uber-founder",
      src: "/media/companies/uber/founder.jpg",
      width: 960,
      height: 1078,
      alt: "Uber co-founder Travis Kalanick speaking at DLD Munich 2015",
      caption: "Uber co-founder Travis Kalanick speaking at DLD Munich (January 2015).",
      role: "Founder / Leadership",
      creator: "Dan Taylor / Heisenberg Media",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      date: "2015-01-18",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Travis_Kalanick_at_DLD_Munich_2015_(cropped).jpg",
    },
    {
      id: "uber-ceo",
      src: "/media/companies/uber/ceo.jpg",
      width: 960,
      height: 1442,
      alt: "Uber CEO Dara Khosrowshahi photographed in January 2018",
      caption: "Dara Khosrowshahi, appointed CEO of Uber Technologies in 2017 to reset governance and lead its path to profitability (January 2018).",
      role: "Founder / Leadership",
      creator: "Financial Times",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      date: "2018-01-26",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dara_Khosrowshahi,_CEO,_Uber_Technologies_Inc_(40040739301).jpg",
    },
  ],
  lyft: [
    {
      id: "lyft-founder",
      src: "/media/companies/lyft/founder.jpg",
      width: 960,
      height: 1252,
      alt: "Lyft co-founder Logan Green speaking at TechCrunch Disrupt SF 2013",
      caption: "Lyft co-founder Logan Green speaking at TechCrunch Disrupt San Francisco (September 2013).",
      role: "Founder / Leadership",
      creator: "TechCrunch (photo by Max Morse)",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      date: "2013-09-08",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Logan_Green_2013.jpg",
    },
    {
      id: "lyft-car",
      src: "/media/companies/lyft/car.jpg",
      width: 960,
      height: 640,
      alt: "Early Lyft car displaying the iconic fuzzy pink mustache on its grille",
      caption: "An early Lyft vehicle wearing the brand's signature pink dashboard/grille mustache (March 2013).",
      role: "Product / Fleet",
      creator: "Quinn Dombrowski",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      date: "2013-03-02",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lyft_Car_Pink_Mustache.jpg",
    },
  ],
  grab: [
    {
      id: "grab-founder",
      src: "/media/companies/grab/founder.jpg",
      width: 960,
      height: 1200,
      alt: "Grab co-founder and CEO Anthony Tan at the World Economic Forum in Davos",
      caption: "Grab co-founder and Group CEO Anthony Tan at the World Economic Forum in Davos (January 2026).",
      role: "Founder / Leadership",
      creator: "Masato Kanda",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      date: "2026-01-20",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:President_Masato_Kanda_meets_with_Anthony_Tan,_Group_CEO_and_Co-founder_of_Grab_at_the_World_Economic_Forum_in_Davos,_Switzerland_-_cropped.jpg",
    },
    {
      id: "grab-car",
      src: "/media/companies/grab/car.jpg",
      width: 960,
      height: 439,
      alt: "Hyundai Ioniq electric GrabCar operating near Soekarno-Hatta International Airport",
      caption: "An electric Hyundai Ioniq operating in Grab's airport fleet near Jakarta (June 2023).",
      role: "Product / Fleet",
      creator: "Firzafp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      date: "2023-06-25",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Hyundai_Ioniq_Electric_(Grab_Car)_near_Soekarno-Hatta_International_Airport.jpg",
    },
  ],
  didi: [
    {
      id: "didi-d1",
      src: "/media/companies/didi/d1.jpg",
      width: 960,
      height: 640,
      alt: "BYD D1 electric ride-hailing vehicle operated by DiDi at Yanling Railway Station",
      caption: "A DiDi-branded BYD D1 — a custom-built electric vehicle engineered specifically for high-utilization ride-hailing fleets in China (August 2024).",
      role: "Product / Fleet",
      creator: "Windmemories",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      date: "2024-08-26",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:20240826_BYD_D1_of_Didi_at_Yanling_Railway_Station.jpg",
    },
    {
      id: "didi-ev",
      src: "/media/companies/didi/ev.jpg",
      width: 960,
      height: 489,
      alt: "BYD Qin Plus electric vehicle operating in DiDi service in Dali, Yunnan",
      caption: "A BYD Qin Plus EV operating in DiDi ride-hailing service in Dali, Yunnan province, China (no freely licensed portrait of Cheng Wei is available on Wikimedia Commons).",
      role: "Product / Fleet",
      creator: "User3204",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      date: "2023-07-11",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:BYD_Qin_Plus_EV_in_DiDi_Chuxing_Service.jpg",
    },
  ],
  bolt: [
    {
      id: "bolt-founder",
      src: "/media/companies/bolt/founder.jpg",
      width: 960,
      height: 703,
      alt: "Bolt co-founder and CEO Markus Villig on stage at Web Summit 2021 in Lisbon",
      caption: "Bolt co-founder and CEO Markus Villig speaking on Centre Stage at Web Summit in Lisbon (November 2021).",
      role: "Founder / Leadership",
      creator: "Web Summit (photo by Diarmuid Greene)",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      date: "2021-11-04",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2021_-_Centre_Stage_DG4_5800_(51654150731).jpg",
    },
    {
      id: "bolt-car",
      src: "/media/companies/bolt/car.jpg",
      width: 960,
      height: 640,
      alt: "Bolt ride-hailing car operating in Prague, Czech Republic",
      caption: "A Bolt ride-hailing car in Prague, illustrating the company's strong Central and Eastern European footprint (May 2024).",
      role: "Product / Fleet",
      creator: "Marek Ślusarczyk (Tupungato)",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      date: "2024-05-05",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:01_Bolt_ride_hailing_app_car_in_Prague,_Czech_Republic_-_ride_hailing_in_Europe.jpg",
    },
    {
      id: "bolt-drive",
      src: "/media/companies/bolt/drive.jpg",
      width: 960,
      height: 592,
      alt: "Bolt Drive car-sharing fleet parked in Vilnius, Lithuania",
      caption: "Bolt Drive car-sharing vehicles parked in Vilnius, Lithuania — part of Bolt's multi-modal European fleet (July 2024).",
      role: "Product / Fleet",
      creator: "Tony Webster",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      date: "2024-07-22",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Bolt_Drive_Cars_in_Vilnius_Lithuania_(54000100639).jpg",
    },
  ],
};

export function getCompanyPhotos(slug: string): CompanyPhoto[] {
  return COMPANY_PHOTOS[slug] ?? [];
}
