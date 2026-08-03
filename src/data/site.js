export const site = {
  title: "Josh's Site",
  author: "Joshua Robles",
  url: "https://hw5-o-algo.j4robles.workers.dev",
  nav: [
    { label: "About", href: "/" },
    { label: "Projects", href: "/projects/" },
    { label: "Contact", href: "/contact/" },
  ],
  social: [
    { label: "GitHub", href: "https://github.com/j4robles" },
    { label: "Roblos", href: "https://www.roblox.com/users/156/profile"}
  ],
  get year() {
    return new Date().getFullYear();
  },
};