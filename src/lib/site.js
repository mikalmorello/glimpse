import config from '../../site.config.json'
import all from '../data/episodes.json'
import { published } from './episodes.js'

export const SITE = config
export const EPISODES = published(all)
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`
