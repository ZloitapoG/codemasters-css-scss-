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
                exclude: /node_modules|\.test\.ts$|\.spec\.ts$|jest\.config\.ts/,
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
    devServer: isDev? {
        port: 4000,
        open: true,
        static: {
            directory: path.join(__dirname, 'dist'),
        },
    }: undefined,
    devtool: isDev? 'inline-source-map' : false,
    }
    return config;
};