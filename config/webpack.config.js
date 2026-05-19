const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')

const rootDir = path.resolve(__dirname, '..')

module.exports = {
  entry: path.join(rootDir, 'src', 'index.js'),

  output: {
    path: path.join(rootDir, 'dist'),
    filename: 'bundle.[contenthash].js',
    clean: true,
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: path.join(rootDir, 'index.html'),
      inject: false,   // We manage script tags manually in index.html
    }),

    // Copy static assets into the dist folder
    new CopyWebpackPlugin({
      patterns: [
        { from: path.join(rootDir, 'external'),      to: 'external' },
        { from: path.join(rootDir, 'image-targets'), to: 'image-targets' },
        { from: path.join(rootDir, 'models'),         to: 'models' },
      ],
    }),
  ],

  devServer: {
    static: rootDir,
    port: 8080,
    hot: true,
    // Allow ngrok tunnels for mobile HTTPS testing
    allowedHosts: ['.ngrok-free.app', '.ngrok-free.dev', 'localhost'],
    headers: {
      // Required for SharedArrayBuffer (used by some WASM modules)
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },

  // Treat large binary assets as separate files
  performance: {
    hints: false,
  },
}
