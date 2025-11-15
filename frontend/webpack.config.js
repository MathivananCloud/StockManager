const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: {
    login: './src/js/login.js',
    welcome: './src/js/welcome.js'
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'js/[name].[contenthash].js',
    clean: true
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/login.html',
      filename: 'login.html',
      chunks: ['login']
    }),
    new HtmlWebpackPlugin({
      template: './src/welcome.html',
      filename: 'welcome.html',
      chunks: ['welcome']
    })
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist')
    },
    compress: true,
    port: 8081,
    open: 'login.html',
    historyApiFallback: {
      index: '/login.html',
      rewrites: [
        { from: /^\/login/, to: '/login.html' },
        { from: /^\/welcome/, to: '/welcome.html' }
      ]
    }
  },
  optimization: {
    splitChunks: {
      chunks: 'all'
    }
  }
};
