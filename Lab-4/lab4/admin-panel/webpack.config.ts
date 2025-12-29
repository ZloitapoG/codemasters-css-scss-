import path from 'path';
import { fileURLToPath } from 'url';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import CopyWebpackPlugin from 'copy-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
    entry: {
        "main": path.resolve(__dirname, 'src', 'index.ts')
    },
    output: {
        filename: `[name].[contenthash].js`,
        path: path.resolve(__dirname, 'dist'),
        clean: true
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/index.html',
            filename: 'index.html',
            favicon:'./public/favicon-quiz.svg',
            cache: false
        }),
        new CopyWebpackPlugin({
            patterns: [
                { from: 'public/favicon-quiz.svg', 
                    to: 'favicon-quiz.svg'
                }
            ]
        })
    ],
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: 'ts-loader',
                exclude: /node_modules/,
            },
            {
                test: /\.css$/,
                use: [
                    'style-loader',
                    'css-loader',
                    'postcss-loader'
                ]
            },
            {
                test: /\.(png|jpg|jpeg|gif|svg|webp)$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'images/[name][ext]'
                }
            }
        ]
    },
    resolve: { extensions: ['.tsx', '.ts', '.js'] },
    devServer: {
        port: 4000,
        open: true,
        static: {
            directory: path.join(__dirname, 'dist'),
        },
    },
    devtool: 'inline-source-map',
};