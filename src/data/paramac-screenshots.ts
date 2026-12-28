export const paramacDesktopScreenshot = {
  title: 'TeraDesk, Desktop Texture Installer and QED',
  src: '/images/paramac/teradesk-textures-qed.png',
  width: 1280, height: 800, featured: true,
  alt: 'TeraDesk on the left, the Macintosh Desktop Texture Installer in the center, and QED on the right.',
  caption: 'The classic Macintosh Desktop Texture Installer runs through ParaMac beside native TeraDesk and QED through ParaTOS, on ptOS in ARM QEMU. Changing the ptOS desktop background from the Mac app doesn’t work yet. ;)',
};

export const paramacScreenshots = [
  paramacDesktopScreenshot,
  {
    title: 'Macintosh and GEM windows on m68k',
    src: '/images/paramac/m68k-windows.png',
    width: 1280, height: 800,
    alt: 'Red and blue Macintosh test windows overlap a green native GEM window.',
    caption: 'A ParaMac regression test stacks Macintosh and GEM windows together on ptOS running on a QEMU 68040.',
  },
  {
    title: 'Macintosh menus on m68k',
    src: '/images/paramac/m68k-menus.png',
    width: 1280, height: 800,
    alt: 'A Macintosh File menu and submenu open in the shared menu bar above overlapping Macintosh and GEM windows.',
    caption: 'A Macintosh test application uses the shared desktop menu bar, including its submenu.',
  },
  {
    title: 'Opening a Macintosh document from TeraDesk',
    src: '/images/paramac/m68k-teradesk.png',
    width: 1280, height: 800,
    alt: 'Macintosh sketch and paint palette windows overlap a TeraDesk directory window.',
    caption: 'On m68k, a TeraDesk file association opens a smoke-test document in ParaMac.',
  },
];
