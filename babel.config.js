const workletsPluginOptions = {};

module.exports = {
presets: ['@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '*': './src/*',
          assets: './src/assets',
          components: './src/components',
          screens: './src/screens',
          layout: './src/screens/layout',
          services: './src/services',
          store: './src/store',
          utils: './src/utils',
          constant: './src/constant',
        },
      },
    ],
   ['react-native-worklets/plugin', workletsPluginOptions],
  ],
};
