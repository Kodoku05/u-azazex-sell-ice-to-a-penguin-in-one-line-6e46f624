/*
 * Pitch angle: sell a diamond-cut ice slide as a courtship upgrade, then let
 * the penguin enjoy the status of making rival pebble gifts look second-rate.
 */
import * as fs from 'node:fs';
import * as path from 'node:path';

const entry = 'Buy this diamond-cut ice slide for your mate, penguin: she gets a grand entrance, while every rival presents a pebble like it is artisanal jewelry.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), entry, 'utf8');
