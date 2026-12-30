import test from 'node:test'
import assert from 'node:assert/strict'
import { validate } from '../src/lib/episodes.js'
import { podcastFeed } from '../src/lib/feed.js'

const episode = (more) => ({ slug: 'a-b', title: 'T', series: 'S', published: true, youtubeId: '', drawings: [], ...more })

test('a plain episode passes', () => assert.deepEqual(validate([episode()]), []))
test('a drawing needs consent and at most a first name', () => {
  const errors = validate([episode({ drawings: [{ file: 'x.jpg', firstName: 'Ann Lee', consent: false }] })])
  assert.equal(errors.length, 2)
})
test('repeated slugs and pasted links are caught', () => {
  assert.equal(validate([episode(), episode({ youtubeId: 'https://youtu.be/x' })]).length, 2)
})
test('no feed without an address or audio', () => {
  assert.equal(podcastFeed({ name: 'N', podcastFeedBaseUrl: '' }, [episode()]), null)
})
test('the feed lists only published episodes with audio, escaped', () => {
  const audio = { file: 'audio/a.mp3', bytes: 5 }
  const xml = podcastFeed({ name: 'A & B', podcastFeedBaseUrl: 'https://x.test/' },
    [episode({ audio }), episode({ slug: 'hidden', published: false, audio })])
  assert.match(xml, /A &amp; B/)
  assert.match(xml, /https:\/\/x\.test\/audio\/a\.mp3/)
  assert.doesNotMatch(xml, /hidden/)
})
