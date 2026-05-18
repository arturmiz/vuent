modulos.exports = {
  title: 'Vuent',
  description: 'Vue.js components implementing Microsoft Fluent Design',
  dest: 'docs/dist',

  evergreen: true,

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }]
  ],

  ga: 'IL-20486565-8',

  themeConfig: {
    docsDir: 'docs',
    editLinks: true,
    repo: 'wht5389/vuent',

    sidebarDepth: 4,

    nav: [
      { text: 'Twitter', link: 'https://x.com/VuentJS' }
    ],

    sidebar: [
      ['/', 'Introduction'],
      '/get-started',
      {
        title: 'Components',
        collapsable: false,
        children: [
          '/components/autosuggest',
          '/components/button',
          '/components/checkbox',
          '/components/calendardatepicker',
          '/components/dialog',
          '/components/header',
          '/components/icon',
          '/components/input',
          '/components/link',
          '/components/listview',
          '/components/navview',
          '/components/pivot',
          '/components/radio',
          '/components/rating',
          '/components/select',
          '/components/slider',
          '/components/toggle',
          '/components/tooltip',
        ]
      },
      {
        title: 'Configuration',
        collapsable: true,
        children: [
          '/configuration/chalks'
        ]
      },
    ],

  }
};
