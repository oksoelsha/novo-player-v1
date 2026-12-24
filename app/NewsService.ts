import { BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import { NewsCollection, NewsItem } from '../src/app/models/news-collection';
import Parser from 'rss-parser';
import { PersistenceUtils } from './utils/PersistenceUtils';
import { ErrorLogService } from './ErrorLogService';

export class NewsService {

    private readonly latestNewsPath = PersistenceUtils.getStoragePath();
    private readonly latestNewsFile = path.join(this.latestNewsPath, 'latest-news');
    private latestNewsDates!: Map<string,number>;
    private static readonly SITES: string[][] = [
        ['https://www.msxlaunchers.info/', 'https://msxlaunchers.info/feed', 'MSX Launchers'],
        ['https://www.msx.org/', 'https://www.msx.org/feed/news/', 'MSX Resource Center'],
        ['https://www.msxblog.es/', 'https://www.msxblog.es/feed/', 'MSX Blog'],
        ['https://msxitalia.org/', 'https://msxitalia.org/feed/', 'Associazione MSX Italia']
    ];
    private static readonly MAX_NEWS_COUNT = 15;

    constructor(private win: BrowserWindow, private errorLogService: ErrorLogService) {
        this.init();
    }

    private init() {
        this.latestNewsDates = this.getSavedLatestNews();
        ipcMain.on('getNews', (event: any) => {
            this.getNews();
        });
    }

    private async getNews() {
        const news: NewsItem[] = [];
        let updatedNews = false;
        Promise.allSettled(NewsService.SITES.map(i => this.getFeedData(i))).then(results => {
            results.forEach(result => {
                if (result.status === 'fulfilled') {
                    news.push(...result.value.news);
                    const latestDate = this.latestNewsDates.get(result.value.site);
                    if (latestDate === undefined || latestDate < result.value.latestTime) {
                        updatedNews = true;
                        this.latestNewsDates.set(result.value.site, result.value.latestTime);
                    }
                }
            });
            if (updatedNews) {
                this.saveLatestNews();
            }
            const truncatedNews = news.sort((a, b) => { return (a.pubDate < b.pubDate) ? 1 : -1 }).slice(0, NewsService.MAX_NEWS_COUNT);
            this.win.webContents.send('getNewsResponse', new NewsCollection(updatedNews, truncatedNews));
        });
    }

    private async getFeedData(feedInfo: string[]): Promise<SiteNews> {
        const parser = new Parser();
        const news: NewsItem[] = [];
        return new Promise<SiteNews>(async (resolve, reject) => {
            let latestTime = 0;
            let feed: Parser.Output<{[key: string]: any}>;
            try {
                feed = await parser.parseURL(feedInfo[1]);
                feed.items.forEach(item => {
                    const publishTime = new Date(item.pubDate as string).getTime();
                    news.push(new NewsItem(item.title, item.link, publishTime, feedInfo[2], feedInfo[0]));
                    if (publishTime > latestTime) {
                        latestTime = publishTime;
                    }
                });
                resolve(new SiteNews(feedInfo[2], news, latestTime));
            } catch (err: any) {
                this.errorLogService.logError('Error connecting to news site', feedInfo[0], ": ", err.message);
                reject();
            }
        });
    }

    private getSavedLatestNews(): Map<string, number> {
        if (fs.existsSync(this.latestNewsFile)) {
            const fileData = fs.readFileSync(this.latestNewsFile);

            // Remove entries in the saved latest news that are not in the current list of sites to check.
            // That happens when a site is removed from the list in a new version of the player.
            const latestNewsDates = new Map<string, number>(JSON.parse(fileData.toString()));
            const siteNames = new Set(NewsService.SITES.map(site => site[2]));
            latestNewsDates.forEach((_, name) => {
                if (!siteNames.has(name)) {
                    latestNewsDates.delete(name);
                }
            });
            return latestNewsDates;
        } else {
            const initialMap = new Map();
            NewsService.SITES.forEach(site => {
                initialMap.set(site[2], 0);
            });
            return initialMap;
        }
    }

    private saveLatestNews() {
        const data = JSON.stringify(Array.from(this.latestNewsDates.entries()));
        fs.writeFileSync(this.latestNewsFile, data);
    }
}

class SiteNews {
    readonly site: string;
    readonly news: NewsItem[];
    readonly latestTime: number;

    constructor(site: string, news: NewsItem[], latestTime: number) {
        this.site = site;
        this.news = news;
        this.latestTime = latestTime;
    }
}
