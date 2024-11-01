module.exports = function (api) {
    api.cache(true)
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            'react-native-reanimated/plugin',
            [
                'module-resolver',
                {
                    root: ['./src'],
                    extensions: ['.js', '.jsx', '.json'],
                    alias: {
                        '@api': './api',
                        '@assets': './assets',
                        '@components': './components',
                        '@hooks': './hooks',
                        '@routes': './routes',
                        '@services': './services',
                        '@store': './store',
                        '@utils': './utils',
                        '@views': './views',
                    },
                },
            ],
        ],
    }
}
