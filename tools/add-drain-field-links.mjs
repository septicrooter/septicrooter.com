import { readFile, writeFile } from 'node:fs/promises';

const edits = [
  ['septic-repair/index.html',
    '<nav class="sr-cross sr-paths" aria-label="More resources"><a href="/homeowner-guide/#repairs-and-costs">Repair, Replacement &amp; Costs guides</a><a href="/field-library/">Browse inspection case studies →</a></nav>',
    '<nav class="sr-cross sr-paths" aria-label="More resources"><a href="/drain-field-repair/">Drain Field Repair &amp; Second Opinions</a><a href="/homeowner-guide/#repairs-and-costs">Repair, Replacement &amp; Costs guides</a><a href="/field-library/">Browse inspection case studies →</a></nav>'],
  ['septic-replacement/index.html',
    '<nav class="sr-cross sr-paths" aria-label="More resources"><a href="/homeowner-guide/#repairs-and-costs">Repair, Replacement &amp; Costs guides</a><a href="/field-library/">Browse inspection case studies →</a></nav>',
    '<nav class="sr-cross sr-paths" aria-label="More resources"><a href="/drain-field-repair/">Could a targeted drain field repair work?</a><a href="/homeowner-guide/#repairs-and-costs">Repair, Replacement &amp; Costs guides</a><a href="/field-library/">Browse inspection case studies →</a></nav>'],
  ['homeowner-guide/chamber-drain-fields-georgia/index.html',
    '<nav class="sr-cross sr-paths" aria-label="Related help"><a href="/field-library/suspected-drain-field-chamber-collapse/">Field Library · Tracing a possible obstruction in a chamber drain field</a>',
    '<nav class="sr-cross sr-paths" aria-label="Related help"><a href="/drain-field-repair/">Drain Field Diagnosis &amp; Repair</a><a href="/field-library/suspected-drain-field-chamber-collapse/">Field Library · Tracing a possible obstruction in a chamber drain field</a>'],
  ['homeowner-guide/drain-field-failing-or-clogged-line/index.html',
    '<nav class="sr-cross sr-paths" aria-label="Related help"><a href="/field-library/high-tank-level-diagnostic-caution/">',
    '<nav class="sr-cross sr-paths" aria-label="Related help"><a href="/drain-field-repair/">Drain Field Diagnosis &amp; Repair</a><a href="/field-library/high-tank-level-diagnostic-caution/">'],
  ['homeowner-guide/signs-of-a-failed-drain-field/index.html',
    '<nav class="sr-cross sr-paths" aria-label="Related help"><a href="/field-library/">',
    '<nav class="sr-cross sr-paths" aria-label="Related help"><a href="/drain-field-repair/">Drain Field Diagnosis &amp; Repair</a><a href="/field-library/">']
];

for (const [file, before, after] of edits) {
  const source = await readFile(file, 'utf8');
  const matches = source.split(before).length - 1;
  if (matches !== 1) throw new Error(`${file}: expected one insertion point; found ${matches}`);
  await writeFile(file, source.replace(before, after));
  process.stdout.write(`linked ${file}\n`);
}
