import type { APIRoute } from 'astro';
import { articlePaths } from '../../../../lib/paths';
import { feedArticle, json } from '../../../../lib/appFeed';
import type { Article } from '../../../../lib/content';

export const getStaticPaths = () => articlePaths('en');

export const GET: APIRoute = ({ props }) => json(feedArticle(props.article as Article, 'en'));
