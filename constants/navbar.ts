export const links = [
  {
    title: "Today",
    href: "/docs",
  },
  {
    title: "Leaderboard",
    href: "/docs/primitives/overview",
  },
  {
    title: "Explore",
    href: "/docs/primitives/styling",
  },
  {
    title: "Pricing",
    href: "/docs/primitives/accessibility",
  },
];

export const dropdownItems = [
  {
    title: "Profile",
    href: "/profile",
  },
  {
    title: "Settings",
    href: "/settings",
    subItems: [
      {
        title: "Account",
        href: "/settings/account",
        status: "disabled",
      },
      {
        title: "Privacy",
        href: "/settings/privacy",
        status: "disabled",
      },
      {
        title: "Notifications",
        href: "/settings/notifications",
        status: "disabled",
      },
      {
        title: "Themes",
        href: "/settings/themes",
        isThemeToggle: true,
      },
    ],
  },
  {
    title: "Log out",
    href: "/logout",
  },
];