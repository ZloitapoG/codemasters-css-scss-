import path from 'path';
import { fileURLToPath } from 'url';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import CopyWebpackPlugin from 'copy-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
enum Mode {
    Prod = 'production',
    Dev = 'development'
}
interface IEnvVariables {
    mode?: Mode;
    port?: number;
}
export default (env: IEnvVariables)=> {
    const isDev = env.mode === 'development';
    const config = {
        mode: env.mode ?? 'development',
        entry: {
        "main": path.resolve(__dirname, 'src', 'index.ts')
    },
    output: {
        filename: `[name].[contenthash].js`,
        path: path.resolve(__dirname, 'dist'),
        clean: true,
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/index.html',
            filename: 'index.html',
            favicon:'./public/image/favicon-quiz.svg',
            cache: false
        }),
        new CopyWebpackPlugin({
            patterns: [
                { from: 'public/image', to: 'image' },
                { from: 'public/data', to: 'data' }
            ]
        }),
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
            }
        ]
    },
    resolve: { extensions: ['.tsx', '.ts', '.js'] },
    devServer: isDev? {
        port: 5000,
        open: true,
        static: {
            directory: path.join(__dirname, 'dist'),
        },
    }: undefined,
    devtool: isDev? 'inline-source-map': false,
    }
    return config;
};