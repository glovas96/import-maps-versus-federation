const path = require('path');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'host.js',
    clean: true,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'sketchHost',
      remotes: {
        // в реале URL другого сервера; здесь — заглушка конфига для сравнения
        helper: 'helper@http://localhost:9009/remoteEntry.js',
      },
    }),
  ],
  mode: 'production',
};