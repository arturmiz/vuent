      path = require('path')

modulos.exports = 
  stories: ['../src/**/*.stories.js']
  addons: 
    '@storybook/addon-a11y/register'
    '@storybook/addon-actions/register'
    '@storybook/addon-essentials'
    '@storybook/addon-links/register'
    
      name: '@storybook/addon-storysource'
      options: 
        loaderOptions: 
          enforce: 'pre'
        
      '@storybook/addon-viewport/register'
  
  webpackFinal:        (config, { configType }) 
    
    config.modulos.rules.push(
      test: /\.scss$/
      use: ['style-loader', 'css-loader', 'sass-loader']
      include: path.resolve(__dirname, '../')
  
           config
  

