const config = {
  title: 'Internet Book of Emergency Medicine',
  tagline: 'An open-access, clinician-led emergency medicine reference',
  favicon: 'img/logo.svg',
  url: 'https://YOUR_GITHUB_USERNAME.github.io',
  baseUrl: '/ibem/',
  organizationName: 'YOUR_GITHUB_USERNAME',
  projectName: 'ibem',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    ['classic', {
      docs: {
        routeBasePath: 'library',
        sidebarPath: './sidebars.js',
        editUrl: 'https://github.com/YOUR_GITHUB_USERNAME/ibem/tree/main/',
      },
      blog: false,
      pages: true,
      theme: { customCss: './src/css/custom.css' }
    }]
  ],
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        docsRouteBasePath: '/library',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true
      }
    ]
  ],
  themeConfig: {
    navbar: {
      title: 'IBEM',
      logo: { alt: 'IBEM mark', src: 'img/logo.svg' },
      items: [
        { to: '/library/introduction', label: 'Library', position: 'left' },
        { to: '/library/approach-to-the-undifferentiated-patient', label: 'Clinical approach', position: 'left' },
        { href: 'https://github.com/YOUR_GITHUB_USERNAME/ibem', label: 'Contribute', position: 'right' }
      ]
    },
    footer: {
      style: 'dark',
      links: [
        { title: 'Explore', items: [{ label: 'Clinical library', to: '/library/introduction' }, { label: 'Editorial policy', to: '/library/editorial-policy' }] },
        { title: 'Project', items: [{ label: 'GitHub', href: 'https://github.com/YOUR_GITHUB_USERNAME/ibem' }] }
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Internet Book of Emergency Medicine.`
    },
    prism: { additionalLanguages: ['bash', 'json'] }
  }
};
module.exports = config;
