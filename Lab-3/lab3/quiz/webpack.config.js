const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const webpack = require('webpack');
require('dotenv').config();

module.exports = {
    entry: './src/script.js',
    mode: 'development',

    devServer: {
        static: './dist',
        port: 8000,
        hot: true
    },

    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist'),
        clean: true
    },

    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
            },
            {
                test: /\.scss$/,
                use: ['style-loader', 'css-loader', 'sass-loader']
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader']
            }
        ]
    },

    plugins: [
        new webpack.DefinePlugin({
            'process.env.QUIZ_ANSWER_1': JSON.stringify(process.env.QUIZ_ANSWER_1 || '2'),
            'process.env.QUIZ_ANSWER_2': JSON.stringify(process.env.QUIZ_ANSWER_2 || '3'),
        }),
        new HtmlWebpackPlugin({
            template: './src/index.html'
        }),

        new CopyWebpackPlugin({
            patterns: [
                { from: 'public/image', to: 'image' },
                { from: 'public/data', to: 'data' }
            ]
        })
    ]
};