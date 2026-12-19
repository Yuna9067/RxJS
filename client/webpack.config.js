const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    entry: './src/index.js',
    output: {
        filename: 'main.js',
        publicPath: '',
        clean: true,
    },
    module:  {
        rules: [
            { test: /\.css$/, use: ['style-loader', 'css-loader'] },
            { test: /\.(png|jpe?g|gif|svg)$/, type: 'asset/resource' },
        ],
    },
    plugins: [new HtmlWebpackPlugin({
            template: './src/index.html'
        })
    ]
};