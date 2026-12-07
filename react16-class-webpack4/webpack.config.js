// webpack 4 の設定ファイル（A-PLAT 農水ツールと同じ世代の書き方）
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  // 入口: ここから import をたどって1つの bundle にまとめる
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'js/[name].[contenthash:8].js'
  },
  module: {
    rules: [
      // .js を Babel で変換（JSX・class properties を普通のJSに）
      { test: /\.js$/, exclude: /node_modules/, use: 'babel-loader' },
      // CSS を <style> タグとして差し込む
      { test: /\.css$/, use: ['style-loader', 'css-loader'] },
      // CSV は「ハッシュ付きファイル名のURL」として import できるようにする
      // → 本番サイトも impact.<hash>.csv を fetch している
      {
        test: /\.csv$/,
        use: { loader: 'file-loader', options: { name: 'data/[name].[contenthash:8].[ext]' } }
      }
    ]
  },
  plugins: [new HtmlWebpackPlugin({ template: './public/index.html' })],
  devServer: { port: 8080 },
  devtool: 'source-map',
  performance: { hints: false }
};
