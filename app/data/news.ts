interface NewsItemBase {
  date: string;
  content: string;
  logo?: string;
  logoDark?: string;
  suffix?: string;
}

export type NewsItem =
  | (NewsItemBase & { href?: string; link?: never })
  | (NewsItemBase & {
      href?: never;
      /**
       * Inline link rendered between `content` and `suffix` (e.g. a journal name).
       * Mutually exclusive with `href` to prevent nested anchor elements.
       */
      link: { text: string; href: string };
    });

export const newsItems: NewsItem[] = [
  {
    date: "2026 Nov",
    content: "Passed my PhD thesis proposal!",
    href: "https://www.ri.cmu.edu/event/ri-phd-thesis-proposal-wenli-xiao/"
  },
  {
    date: "2026 Oct",
    content: "Invited talk on the future of coding agents for robotics at Stanford IPRL Lab."
  },
  {
    date: "2026 Oct",
    content: "Invited talk on agentic robotics and ENPIRE on the ",
    link: {
      text: "RoboPapers podcast",
      href: "https://www.youtube.com/watch?v=BneHeMDaynI"
    },
    suffix: "."
  },
  {
    date: "2026 Sep",
    content: "ENPIRE was accepted by CoRL 2026!"
  },
  {
    date: "2026 Aug",
    content: "SONIC was accepted by ",
    link: {
      text: "Science Robotics",
      href: "https://www.science.org/doi/10.1126/scirobotics.aed4592"
    },
    suffix: "!"
  },
  {
    date: "2026 Jun",
    content: "Joined Physical Intelligence",
    href: "https://www.pi.website/",
    logo: "/images/pi-logo.png",
    logoDark: "/images/pi-logo-dark.png"
  },
  {
    date: "2026 Jun",
    content: "ENPIRE released!",
    href: "https://x.com/DrJimFan/status/2066921736369766762"
  },
  {
    date: "2026 Apr",
    content: "CaP-X was accepted by ICML 2026!"
  },
  {
    date: "2026 Feb",
    content: "VIRAL and DoorMan were accepted by CVPR 2026!"
  },
  {
    date: "2026 Jan",
    content: "PLD was accepted by ICLR 2026!"
  },
  {
    date: "2025 Oct",
    content: "Received CMU RI Presidential Fellowship!"
  }
];
