// mariOS settings. pictures can be full links, or file names of pictures uploaded next to this file.
(function () {
// ===== SETTINGS START =====

// ---- ARTWORK ----
var LAPTOP_CLOSED      = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgh5kmAteaobVXLbaxiriElXxIpgot6ezAQXYycGqDZqrCARFruxrvwelSHM0sck9oeoMWGab9l0fQSHblxazuu43sl9NfNADxJBXsSSQWGLoETbCMQ8n_bBjHAjjppU8FeSg8pQvywq-2_OA0-S-fzC3OIVmGfzyyq0S0jhjqz3mBj9KzIrwoAORWx3xgA/s0/Polished%20chartreuse%20laptop%20with%20lotus%20accents.png`;
var LAPTOP_KEYBOARD    = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhqLyb8d6HEvVwCUo_ifOofFebfHWJtFWVdKlRD0fJEzOehsn_CyTrfmHz2Xp7WeCxfpjPKKODDALn-L-qvDetB3-8TFrlpvmqJ1tDFDBLfzpet-3yaO6W1cIOV5Z4sjZrM8Ywwvg9VVmK1Jg4qNSqZteUT_b0seJ5ymJ3_w8Ey6yrm2gO_yPoEHAEyoQbK/s0/Chartreuse-Shell%20White%20Laptop%20Keyboard%20Base.png`;
var LAPTOP_SCREEN      = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEglbXSGhnfIp0Am3JAnw1iG_3b-aIwpArEDqnjyO7ywv-XKxOz8Wib2RUPkj7yYGAuPqIENoX7xKtZ4h65AIQiCLMtTCy0zCJbhl4K1pxldr_xpR4hTI739qD1KSuPgrQcrZNwKvko7zswsLdyKdTc08CBuvB59gEQfRU2346CGzWGTTSYmqzeJnTGO37Cm/s0/Lime-rimmed%20white%20laptop%20display%20bezel.png`;
var WALLPAPER          = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhtM5Zzn_dHVyrZKkwM101vR_qDmsWbTxPDGLhIqKdJIP8rVmka8egEPjLK4WTUthLEH2pmnuSAQxu_hwXxv1Ina_j9o5a2XdCCjkqhfsCZxaBfCB047qRjdUth2OhmmkOkxK40NAoVNxPbhWHetjJBSh0QMa9AHDthGdpVnqxT2hkKKKs9435JfetRGfji/s0/zDesktop%20Wallpaper.png`;
var LOTUS_LOGO         = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEixkU6mmXwhJdNpBo0VP7Mf6e3OSWoesNnUorhJOMSipUHqTRd60A1HKQ4nVAKdPFta_C5v5coR-XAnLBqyfR9URVhYi_YuMWjK2_9h78wNgVKGLu29F-Q0jmZXIjeH-dqPZTN2hO4y81rWjB4Bsi6AumJxM0IGBnjyOx6dEt_kBXvesnGes3rgzq7JSwrJ/s0/MariOS%20Butterful%20Logo.png`;
var ICON_RECYCLE_FULL  = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhtYPwT-y_59-9VyKInxPq5aFbJcfc5HEkWU4npaJ1Rj8UphBMJuC66aQg1H8NOfFeHBwVN9iMCmfhl-QByeifSCABtcVeyQ3qUbL_-jZSeTPGah3oT-jcSFzI0NUSXDfgjKDNhynJEPUKMylgWYLFvaMosSG1X7-TWIqjieYcY0Jq4JWZMy30e0ls8dDOr/s0/Lotus%20Recycle%20Bin%20Full.png`;
var ICON_RECYCLE_EMPTY = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhJG5pyC4ynvp7862F0NE6MJALZlT9NN2ehWsv0osGtIQrYZZjFSxxa6xDgVDoy5UttS_F3KMK4iH0YkmIYrVPIGgOtHlYw5lYdYP8owDC5oOUlzpbyZ9t7mEPQyRK5DI_Nla8lX41NkQfF0I48yDFitzfB-bx-R74mseKGVYCFTXLfkmV_OFPbt627syAT/s0/Lotus%20Recycle%20Bin%20Empty.png`;
var ICON_PAINT         = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjw8dgyUCcPefk9BHsoP2VB1b6_NflDZwM1xzH5i3fj5_DeKxgVkA9ZY719ecReK_viZp-gR4O6PHEOIrEN8GNWC7ogKb6zvFKWfV_QRCyk74HoGE9dv5LyZ0vOgHrigopTxhU5TYPk1g-u1E04LggaB5iMwV49pwym1H9O1mT0KB0FH0uFatBsc60LyrD9/s0/Lotus%20Paint%20App.png`;
var ICON_INTERNET      = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi9ZKMpzkxNY4p4CUOOqX3PYBvtDWYEbySVuEQQRonITUTtmOUaaDHqLph3oiHHprbM5d4gmWEKemB1kncQ2P13VU45WT98W01kCrOz55vd2OBfnrjwyKLXuhizgMcL3hDszsDhEyY6AKrIjZNgOxmhsF-YJTFPRLGBmDle9zYgqTbFSaNuY0180rLp80pM/s0/Lotus%20Internet%20Explorer.png`;

// ---- ICON SHEETS ----
var ICON_SHEET_FILES      = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhUbv4vCVLLDs3UA9ZaGpOA4Ky8DQnQ6_BpkQnFkDQ4ulQKZvRmxJA1jasSAz_KmRPLexMlaMuPEG01YH6X6UzXS_xt7qikMpGXogOaE1L1dKUAV5OoS4n3MHQ4aqAjXfWCGQIpeAFyYAR1gTldBI9kg-RrnH5JCEo7D9nrBa0rgez4ileafrGSaPL767V7/s0/MariOS%20File%20Management%20Icon%20Sheet.png`;
var ICON_SHEET_NAVIGATION = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgeUb9HLTx23xTYpyNsRA9nMj2mA4hyphenhyphenhV1L1a_yrUQAOjlwQN0akjXEMdpPi_lo2UN7meiVxvTxfQEx1ay2YXFag4WaQ72mqxEhpt4GaQFsvtHq40aHrDDzImK9YttBajaLa7lO1qqEa4PS7XeUZ3RahngPglZU9KmTCoUu_lX_RjmLqv2Hfi4eHT4YDX9A/s0/MariOS%20Navigation%20Icon%20Sheet.png`;
var ICON_SHEET_SYSTEM     = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjwccgnwv-qYv9iIPtkhHEWjwgksXGTi5PQ4vk34r_Mh2Z0A0PWNEAjLPLWruCzr_jmijTr_K7QE98uGMwkoNVK5J_lYYJmvGqtNCux_ztEiS69nbGCXgkIysIvjAcaOHgWzsijL_U4lX9sD-ThLcUPCXNbahcspibEOANMPSZcteM-sLoey0IABzf1F6Dh/s0/MariOS%20System%20Icon%20Sheet.png`;
var ICON_SHEET_TOOLS      = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg4L93WaS99chgBTIy8UDasJq6u9dQPvy1LGiRtRvWeUsnTRuapDY_Ag7r0DpmEnLwNzDRTiuFdvxYTUtdwFEW3mqX_ZmnmbnZj0M-IufzNc8d5W1hroM95rtVzSMolH4rDnGUQu6GhHPXyxjPN786zzwVrV5zQ-5PAWryOvSWkvkwu-n2gIUXL9bYTN6iR/s0/mariOS-tool-icons-sheet.png`;
var ICON_SHEET_INTERNET  = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhEK02D_kSIm63eqQKteqiSYmCDi3wJA5TBDeVtOb8gF9vKQ_AZ33RlGsv2ftFDEeo0IMTedT27klgq0-X2Q35OJj4fUSsexGt_ZJCY5YOnWNUmJn_xuD706sarLusYVR5oLdjGtsYKRHdNiQA92sPIp5exj-gViVmhlR5coA3fToCSy5P24ishE1rHSl6V/s0/mariOS-internet-expansion.png`;   // Internet Explorer sheet (2048 x 1024, 4 across, 2 down)

// ---- MARI! LOGO ----
var MARI_LOGO = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgpD-7Vc9xfHYEi-ELNTkwzbCV6v-QnWF1dWaMs337_b_Qg18U6PuKtqXYM-84bJyhBkSwoY59Lb2WGkE_ah9yoEPxfg_Q0FU3uJsuqGPt8_eBoC28bE2hgca_NVPKSMIAFPOZ5A6GIUBKvY4p6m4jdAVFcF79xfsU0RIKFB_LMVCWakjZpjRPSl340cLLZ/s0/Mari-Strawberry-Logo.png`;   // the official Mari! logo (transparent PNG), used on the homepage and search pages

// ---- BRANDING ----
var STARTUP_LOGO       = ``;
var SHUTDOWN_LOGO      = ``;
var WELCOME_PICTURE    = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhmzz8Rpw9KU7JdxqewHxke7GuR4jDHI221CLZnDUGh4iC9wmXfy49kh3-2nRNedH8zzkKslgrK_9hRekvfFNW3NGApostV4a7SnVuzQu9yRbJsM4oDImDO7oG6grTrvvPbIpb3tfYGcr9soolV3Nrood2vucXMrauAwrp_wl0obQmZRSlsGHirZnnbTtQm/s0/zLotus%20profile%20picture.png`;
var START_MENU_PICTURE = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhmzz8Rpw9KU7JdxqewHxke7GuR4jDHI221CLZnDUGh4iC9wmXfy49kh3-2nRNedH8zzkKslgrK_9hRekvfFNW3NGApostV4a7SnVuzQu9yRbJsM4oDImDO7oG6grTrvvPbIpb3tfYGcr9soolV3Nrood2vucXMrauAwrp_wl0obQmZRSlsGHirZnnbTtQm/s0/zLotus%20profile%20picture.png`;
var START_BUTTON_ICON  = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEixkU6mmXwhJdNpBo0VP7Mf6e3OSWoesNnUorhJOMSipUHqTRd60A1HKQ4nVAKdPFta_C5v5coR-XAnLBqyfR9URVhYi_YuMWjK2_9h78wNgVKGLu29F-Q0jmZXIjeH-dqPZTN2hO4y81rWjB4Bsi6AumJxM0IGBnjyOx6dEt_kBXvesnGes3rgzq7JSwrJ/s0/MariOS%20Butterful%20Logo.png`;
var IE_LOADING_ICON    = `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi9ZKMpzkxNY4p4CUOOqX3PYBvtDWYEbySVuEQQRonITUTtmOUaaDHqLph3oiHHprbM5d4gmWEKemB1kncQ2P13VU45WT98W01kCrOz55vd2OBfnrjwyKLXuhizgMcL3hDszsDhEyY6AKrIjZNgOxmhsF-YJTFPRLGBmDle9zYgqTbFSaNuY0180rLp80pM/s0/Lotus%20Internet%20Explorer.png`;

// ---- NAME ----
var USER_NAME = `mari`;

// ---- SIZES ----
var SIDEBAR_WIDTH = 230;
var EXPANDED_SIZE = 0.94;

// ---- ALIGNMENT ----
var SCREEN_WIDTH      = 78;
var SCREEN_SHIFT_X    = 0;
var KEYBOARD_SHIFT_X  = 0;
var KEYBOARD_SHIFT_Y  = 0;
var HINGE_ON_KEYBOARD = 2.2;
var HINGE_ON_SCREEN   = 99.3;
var DISPLAY_LEFT = 5.92, DISPLAY_TOP = 9.58, DISPLAY_RIGHT = 94.14, DISPLAY_BOTTOM = 89.54;
var CLOSED_HINGE_WIDTH = 77.1, CLOSED_FRONT_EDGE = 90.5, CLOSED_FRONT_WIDTH = 98.6;
var POWER_KEY_LEFT = 81.2, POWER_KEY_TOP = 9.4, POWER_KEY_WIDTH = 5.25, POWER_KEY_HEIGHT = 5.3;

// ---- RECYCLE BIN ----
var RECYCLE_BIN = [
{ name: `3am thought.txt`, type: `text`, date: `2026-12-16`, from: `Notes`,
    content: `write the note here.

it can be several lines long.` },
  { name: `old banner.png`, type: `image`, date: `2026-12-01`, from: `Scrapped designs`,
    image: `PASTE /s0/ LINK HERE` },
  { name: `mystery.zip`, type: `other`, date: `2026-11-20`, from: `Downloads` } 
];

// ---- FOLDERS ----
// each folder is a desktop icon. inside it, one line per thing:
//   text or code:  { name: `my code.txt`, type: `text`, content: `...` }
//   picture:       { name: `my picture.png`, type: `image`, image: `LINK` }
//   tutorial:      { name: `my tutorial`, type: `tutorial`, content: `...` }
//                  (in a tutorial, a line with only a picture link shows the picture, and "# " starts a heading)
//   folder inside: { name: `my folder`, type: `folder`, items: [ ... ] }
var FOLDERS = [
  { name: `blog codes`, items: [
  ] },
  { name: `tutorials`, items: [
  ] }
];

// ---- INTERNET EXPLORER: HOMEPAGE ----
// the first page Internet Explorer opens (mari://home).
var IE_HOMEPAGE = {
  name: `Mari!`,
  updates: [
    `the new Mari! homepage is up!`,
    `DesktopPets and Planet Quiz are still under construction`
  ]
};

// ---- INTERNET EXPLORER: MY WEBSITES ----
// one line per site, in the order they show in the homepage directory.
// it opens at mari://address. don't change an address once people have saved it.
// a new address with no page made yet shows an "under construction" page.
var IE_SITES = [
  { address: `adoptme`, name: `DesktopPets`, about: `Adopt a little friend who lives on your desktop.`, keywords: `pets adopt animal desktop pet egg` },
  { address: `quizzes`, name: `Quiz Me, Mari!`, about: `Find out which Totally Spies! girl you are and more.`, keywords: `quiz quizzes personality test totally spies` },
  { address: `surf`, name: `Click Clique`, about: `A collection of my favourite corners of the internet.`, keywords: `links directory websites blogs fashion surf` },
  { address: `graphics`, name: `Graphics Galore`, about: `Find blinkies, buttons, pixels and other goodies for your website.`, keywords: `graphics blinkies buttons pixels gifs resources` }
];

// ---- INTERNET EXPLORER: CLICK CLIQUE ----
// categories, in the order they show. a category with no sites is hidden.
var SURF_CATEGORIES = [`Fashion`, `Personal blogs`, `Things to do`, `Creative websites`, `Internet curiosities`, `Useful websites`, `Miscellaneous`];
// one line per website. picture and button (88 x 31) are optional.
// { name: `site name`, link: `https://...`, category: `Fashion`, about: `one line about it`, picture: ``, button: ``, keywords: ``, featured: false },
var SURF_SITES = [
];

// ---- INTERNET EXPLORER: GRAPHICS GALORE ----
var GRAPHICS_CATEGORIES = [`Blinkies`, `Buttons`, `Pixels`, `Borders`, `Dividers`, `Favicons`, `GIFs`, `Blog resources`];
// { name: `site name`, link: `https://...`, category: `Blinkies`, about: `one line about it`, picture: ``, button: ``, keywords: ``, featured: false },
var GRAPHICS_SITES = [
];

// ---- INTERNET EXPLORER: ADS ----
// one banner shows on the homepage, picked at random. with none switched on, the space disappears.
//   picture: 468 x 60 banner (a gif works too). empty = the drawn banner.
//   goes:    one of my websites: `adoptme`, `quizzes`, `surf`, `graphics`, `home`.
//   look:    colours of the drawn banner: `flash`, `glitter`, `lime`, `aqua` or `grape`.
//   on:      false hides it.
var BANNER_ADS = [
  { text: `SINGLE PUPPIES IN YOUR AREA!`, small: `they are waiting to meet you`, look: `flash`, picture: ``, goes: `adoptme`, on: true },
  { text: `ADOPT YOUR VERY OWN DESKTOP PET!`, small: `100% free * no batteries`, look: `aqua`, picture: ``, goes: `adoptme`, on: true },
  { text: `WHICH SPY ARE YOU?`, small: `take the quiz now!!`, look: `glitter`, picture: ``, goes: `quizzes`, on: true },
  { text: `FREE GRAPHICS FOR YOUR BLOG!`, small: `blinkies * buttons * pixels`, look: `lime`, picture: ``, goes: `graphics`, on: true },
  { text: `BORED?? CLICK HERE!`, small: `the best links on the web`, look: `grape`, picture: ``, goes: `surf`, on: true }
];

// ---- PAINT STAMPS ----
// one line per stamp sheet: its link, the tab it goes under, the starting size,
// how many stamps across and down, then the stamp names in reading order.
// pixel: `yes` keeps pixel art crisp.
var STAMP_SHEETS = [
  { image: `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiK3j3QqI1dfmB_FXKybMKfRWQiupr26KGgKHIHF0XsmL01iCT9Kzp3i0jrOoj0Bt_faoehYZZuLmU8k6YRO5Oj0Q1xC9iP6CITxwFUrpACMAXFv3XgtBfNbHCXsawlLXlZS9S1QkJy3bBr-p9RYp0wHM3R8Mlh_f-9_OnIrM4aFqWRdx1gbotmGmsDjkzI/s0/mariOS-garden-stamps-12x.png`, category: `pixel`, size: 32, grid: `4x2`, pixel: `yes`,
    stamps: `strawberry, butterfly, bow, tulip, shooting star, love letter, cherries, bunny` },
  { image: `https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgWlhZj8osNO1Y68v1UmHWWiecRCZ-BiJqOz2Gk1cMB8LvZ4Z-ZIjkgL1tcszt-poe53RSAZ3hWgPK6J6uoi1WyslYXjGnR8vt2wgQPQBviZxpGJalCCmPfaPpM8c163f2wiAxRYlLH_yCQanobYYR-YKcL3EIA9hlHD2O4kHBbbO6AFMXrNXDT2mnrusnq/s0/Pastel%20retro%20software%20stamp%20atlas.png`, category: `mari`, size: 48, grid: `4x2`,
    stamps: `lotus, lily pad, dragonfly, flip phone, cd, laptop, perfume, kiss` }
];
// single stamps, one picture each (optional)
var STAMPS = [
];

// ---- ICONS ----
var ICONS = {
  tool_select: ``, tool_eraser: ``, tool_fill: ``, tool_picker: ``, tool_pencil: ``, tool_brush: ``, tool_airbrush: ``,
  tool_text: ``, tool_line: ``, tool_rectangle: ``, tool_ellipse: ``, tool_stamp: ``, tool_magnifier: ``,
  window_minimize: ``, window_maximize: ``, window_restore: ``, window_close: ``, menu_tick: ``,
  scroll_up: ``, scroll_down: ``, scroll_left: ``, scroll_right: ``,
  alert_heart: ``, laptop_close: ``, sidebar_sparkle: ``,
  ie_adoptme: ``, ie_quizzes: ``, ie_surf: ``, ie_graphics: ``, ie_news: ``, ie_star: ``, ie_lucky: ``, ie_page: ``
};
// ---- INTERNET EXPLORER LOGOS AND ICONS ----
// the Mari! logo and the Internet sheet are above. these are for the other sites.
// transparent PNG links. leave a slot empty to keep the temporary one.
var IE_LOGOS = {
  adoptme: ``,     // DesktopPets
  quizzes: ``,     // Planet Quiz
  surf: ``,        // Click Clique
  graphics: ``     // Graphics Galore
};
var IE_ICONS = {
  egg: ``,         // DesktopPets hatching egg (about 64 x 64)
  cover: ``        // Planet Quiz cover picture (about 90 x 90)
};
// ===== SETTINGS END =====

window.mariOSSettings = {
  art: { closed: LAPTOP_CLOSED, keyboard: LAPTOP_KEYBOARD, screen: LAPTOP_SCREEN, wallpaper: WALLPAPER, logo: LOTUS_LOGO,
    binFull: ICON_RECYCLE_FULL, binEmpty: ICON_RECYCLE_EMPTY, paint: ICON_PAINT, ie: ICON_INTERNET },
  brand: { boot: STARTUP_LOGO, bye: SHUTDOWN_LOGO, welcome: WELCOME_PICTURE, startPic: START_MENU_PICTURE, startBtn: START_BUTTON_ICON, ieLoad: IE_LOADING_ICON },
  user: USER_NAME, sidebarWidth: SIDEBAR_WIDTH, expanded: EXPANDED_SIZE,
  align: { screenW: SCREEN_WIDTH, screenX: SCREEN_SHIFT_X, kbX: KEYBOARD_SHIFT_X, kbY: KEYBOARD_SHIFT_Y,
    hingeKb: HINGE_ON_KEYBOARD, hingeScr: HINGE_ON_SCREEN,
    dl: DISPLAY_LEFT, dt: DISPLAY_TOP, dr: DISPLAY_RIGHT, db: DISPLAY_BOTTOM,
    closedHingeW: CLOSED_HINGE_WIDTH, closedFront: CLOSED_FRONT_EDGE, closedFrontW: CLOSED_FRONT_WIDTH,
    powerX: POWER_KEY_LEFT, powerY: POWER_KEY_TOP, powerW: POWER_KEY_WIDTH, powerH: POWER_KEY_HEIGHT },
  sheets: { files: ICON_SHEET_FILES, nav: ICON_SHEET_NAVIGATION, system: ICON_SHEET_SYSTEM, tools: ICON_SHEET_TOOLS, internet: ICON_SHEET_INTERNET },
  ie: { home: IE_HOMEPAGE, sites: IE_SITES, surfCats: SURF_CATEGORIES, surf: SURF_SITES, gfxCats: GRAPHICS_CATEGORIES, gfx: GRAPHICS_SITES, ads: BANNER_ADS, logos: IE_LOGOS, icons: IE_ICONS, mari: MARI_LOGO },
  bin: RECYCLE_BIN, folders: FOLDERS, stamps: STAMPS, stampSheets: STAMP_SHEETS, icons: ICONS
};
})();

// ---- DESKTOP PETS ----
// sizes: 2 = small, 3 = medium, 4 = big
window.mariOSSettings.pets = {
  blogSize: 3,
  laptopSize: 2
};

