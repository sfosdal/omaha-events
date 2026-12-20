#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://omaha.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/omaha-events/archive/events-archive.json',
});
