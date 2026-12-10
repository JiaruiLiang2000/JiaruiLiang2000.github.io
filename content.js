/* ==========================================================================
   SITE CONTENT — the only file you need to edit to post something new.
   --------------------------------------------------------------------------
   NEW ESSAY
     1. Write it as Markdown in  essays/your-slug.md
     2. Copy one essay block below, change slug/title/date/file.
        (Essay hosted elsewhere? Skip the .md and add  link: "https://…")
   NEW PHOTO SERIES
     1. Drop the pictures in  images/your-slug/
     2. Copy one photo block below and list the files + captions.
   Newest items appear on the homepage automatically (sorted by date).
   Dates: "YYYY-MM-DD", "YYYY-MM" or "YYYY".  type: "essay" | "photo" | "video"
   ========================================================================== */

window.SITE = {
  name: "Jiarui Liang",
  tagline: "Essays and Visual Documents",

  // Big picture behind the welcome words on the homepage
  heroImage: "images/header.jpg",

  // The three cards on the homepage (*_zh = Chinese homepage)
  sections: {
    photo: { title: "Photography", title_zh: "照片", blurb: "Moments I found peculiar or just quirky.", blurb_zh: "一些或许好玩的瞬间。", cover: "images/000001.jpg" },
    essay: { title: "Essays", title_zh: "文章", blurb: "Pictures are my first language, but sometimes I write too :)", blurb_zh: "偶尔我也写点东西。", cover: "images/000014.jpg" },
    video: { title: "Videos", title_zh: "视频", blurb: "This page will be intentionally left blank until I actually get a film done.", blurb_zh: "还没拍出来，先占个位置。", cover: "", emptyNote: "Intentionally left blank.", emptyNote_zh: "此处留白。" }
  },

  // Photo projects and essays. Titles/texts are shown as-is in both languages.
  // Photo projects use the foldable layout by default (column view + "Index" button).
  // Optional: sidebar: "open" to start with the index shown; layout: "column" | "sheet" to override.
  items: [
    {
      type: "essay",
      slug: "haiku-six",
      title: "高雅创作丨俳句六首",
      date: "2021-10-22",
      blurb: "",
      cover: "images/essays/haiku/cover.png",
      file: "essays/haiku-six.md"
    },
    {
      type: "essay",
      slug: "gta6-game-of-our-time",
      title: "What GTA6 Tells Us as the Game of Our Time",
      date: "2025",                   // TODO: publish date, e.g. "2025-11-03"
      blurb: "Despite our fears, we dance for this oasis.",
      cover: "images/essays/gta6/cover.webp",
      file: "essays/gta6-game-of-our-time.md",
      substack: "https://substack.com/@jiaruiliang/p-228099142"   // optional "Also on Substack" link
    },
    {
      type: "photo",
      slug: "etude-of-geometry",
      title: "Etude of Geometry",
      date: "2023",                  // TODO: confirm date
      blurb: "Put these geometric patterns together, and you've found the way to cut corners on the long march towards becoming a photography master... This will be my last time doing it.",
      cover: "images/Geometry/000025.JPG",
      layout: "split",
      sidebar: "folded",
      photos: [
        { src: "images/Geometry/000001.JPG", caption: "" },
        { src: "images/Geometry/000004.JPG", caption: "" },
        { src: "images/Geometry/000025.JPG", caption: "" },
        { src: "images/Geometry/000026.JPG", caption: "" },
        { src: "images/Geometry/000027.JPG", caption: "" },
        { src: "images/Geometry/000028.JPG", caption: "" },
        { src: "images/Geometry/000034.JPG", caption: "" },
      ]
    },
    {
      type: "photo",
      slug: "summer-2022",
      title: "2022和最后的夏天",
      date: "2022",
      blurb: "在看不到尽头的例外状态里，夏天被狂欢、等待和和沉默燃尽。",
      cover: "images/Summer2022/JAY.JPG",
      layout: "split",
      sidebar: "folded",
      photos: [
        { src: "images/Summer2022/000041.JPG", caption: "" },
        { src: "images/Summer2022/000017.JPG", caption: "" },
        { src: "images/Summer2022/000018.jpg", caption: "" },
        { src: "images/Summer2022/JAY.JPG", caption: "" },
        { src: "images/Summer2022/000023.JPG", caption: "" },
        { src: "images/Summer2022/000013.JPG", caption: "" },
        { src: "images/Summer2022/000022.jpg", caption: "" },
        { src: "images/Summer2022/000024.JPG", caption: "" },
        { src: "images/Summer2022/000026.JPG", caption: "" },
      ]
    },
    {
      type: "photo",
      slug: "18-snapshots-in-tibet",
      title: "18 Snapshots in Tibet",
      date: "2020-12",
      blurb: "Finished in December, 2020.",
      cover: "images/Tibet/17.jpg",
      layout: "split",
      sidebar: "folded",
      photos: [
        { src: "images/Tibet/01.jpg", caption: "Police Station, Lhasa" },
        { src: "images/Tibet/02.jpg", caption: "Construction Site, Lhasa" },
        { src: "images/Tibet/03.jpg", caption: "The Johkang, Lhasa" },
        { src: "images/Tibet/04.jpg", caption: "The Johkang, Lhasa" },
        { src: "images/Tibet/05.jpg", caption: "Street of Lhasa" },
        { src: "images/Tibet/06.jpg", caption: "Street of Lhasa" },
        { src: "images/Tibet/07.jpg", caption: "Street of Lhasa" },
        { src: "images/Tibet/08.jpg", caption: "Street of Lhasa" },
        { src: "images/Tibet/09.jpg", caption: "Potala Palace, Lhasa" },
        { src: "images/Tibet/10.jpg", caption: "Potala Palace, Lhasa" },
        { src: "images/Tibet/11.jpg", caption: "Potala Palace, Lhasa" },
        { src: "images/Tibet/12.jpg", caption: "Yamdrok Yumtso, Nagarzê County" },
        { src: "images/Tibet/13.jpg", caption: "Puma Yumtso, Nagarzê County" },
        { src: "images/Tibet/14.jpg", caption: "Puma Yumtso, Nagarzê County" },
        { src: "images/Tibet/15.jpg", caption: "Karola Glacier, Nagarzê County" },
        { src: "images/Tibet/16.jpg", caption: "Lung Ta, Tingri County" },
        { src: "images/Tibet/17.jpg", caption: "Lung Ta, Tingri County" },
        { src: "images/Tibet/18.jpg", caption: "Mount Everest, Tingri County" },
      ]
    }

    // Essay example (Markdown file in essays/):
    // {
    //   type: "essay", slug: "my-essay", title: "My Essay", date: "2027-01",
    //   blurb: "", cover: "", file: "essays/my-essay.md"
    // },
  ],

  // Footer bits
  notes: [
    { text: "I'm still alive.", stamp: "Up to now" },
    { text: "I was born.", stamp: "2000/05/01" }
  ],
  posts: [
    { text: "This is a pseudo-link.", stamp: "I said it." },
    { text: "I haven't had anything smart to put here.", stamp: "Perhaps I never will." }
  ],
  notes_zh: [
    { text: "我还活着。", stamp: "今天" },
    { text: "我出生了。", stamp: "2000/05/01" }
  ],
  posts_zh: [
    { text: "这个链接是假的。", stamp: "真的。" },
    { text: "说点啥好呢", stamp: "我也不知道" }
  ],
  // icon = Font Awesome brand name (fontawesome.com/icons, "brands")
  socials: [
    { label: "X", icon: "x-twitter", url: "https://x.com/JiaruiLiang2000" },
    { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/jrliangbinich/" },
    { label: "LinkedIn", icon: "linkedin-in", url: "https://www.linkedin.com/in/jiarui-liang-284b58141/" },
    { label: "Facebook", icon: "facebook-f", url: "https://www.facebook.com/profile.php?id=100004143887136" }
  ]
};
