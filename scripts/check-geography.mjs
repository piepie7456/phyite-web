import assert from 'node:assert/strict';
import { ground, riverY, riverZ, flows, project, initialView } from '../client/src/utils/watershed.js';
import { waterSteps } from '../client/src/data/water-cycle.js';
import { elevation, solarDay, summitX } from '../client/src/utils/geography.js';
import { topics, climates, riverStops } from '../client/src/data/geography.js';

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} ≠ ${b}`);
for (const latitude of [-85, -70, -45, 0, 23.44, 60, 70, 85]) {
  close(solarDay(latitude, 0).hours, 12);
  const june = solarDay(latitude, 23.44);
  close(june.hours + solarDay(latitude, -23.44).hours, 24);
  close(june.altitude(12), 90 - Math.abs(latitude - 23.44));
  if (june.hours > 0 && june.hours < 24) close(june.altitude(12 - june.hours / 2), 0);
}
assert.equal(solarDay(70, 23.44).hours, 24);
assert.equal(solarDay(70, -23.44).hours, 0);
close(elevation(summitX, 0), 800);
close(elevation(summitX, 120), 0);
close(elevation(summitX - 75, 0), 450);
close(elevation(summitX + 110, 0), 450);
assert.ok(elevation(summitX - 50, 0) < elevation(summitX + 50, 0));
for (const topic of topics) {
  assert.ok(topic.options[topic.correct]);
  for (const pair of [topic.name, topic.alt, topic.question, topic.explanation, topic.quiz, ...topic.options, topic.reason]) {
    assert.ok(pair.length === 2 && pair.every(Boolean), topic.image);
  }
}
for (const station of riverStops) {
  assert.ok(station.x > 0 && station.x < 1200 && station.y > 0 && station.y < 420);
  for (const pair of [station.name, station.short, station.title, station.text, station.prompt, station.reveal]) {
    assert.ok(pair.length === 2 && pair.every(Boolean));
  }
}
for (const sample of climates) {
  assert.equal(sample.temp.length, 12);
  assert.equal(sample.rain.length, 12);
  assert.ok(sample.temp.every(t => t >= -10 && t <= 30));
  assert.ok(sample.rain.every(mm => mm >= 0 && mm <= 300));
  for (const pair of [sample.name, sample.clue, sample.task, sample.answer]) {
    assert.ok(pair.length === 2 && pair.every(Boolean));
  }
}
// 河床应低于水面，湖面等高，地表水流向海洋。
for (let i=0; i<=160; i++) {
  const x=-6+i*.05;
  assert.ok(ground(x,riverZ(x)) < riverY(x));
  assert.ok(riverY(x) >= riverY(x+.05));
}
close(riverY(-3.7), riverY(-2.5));
close(riverY(2), 0);
for (const [i, step] of waterSteps.entries()) {
  assert.ok(i === waterSteps.length-1 || flows.some(flow => flow.step === i));
  for (const pair of [step.name, step.title, step.text, step.watch]) assert.ok(pair.length === 2 && pair.every(Boolean));
}
for (const flow of flows) {
  for (const point of [...flow.points,flow.tag]) {
    const [x,y] = project(point,initialView);
    assert.ok(x>0 && x<1000 && y>0 && y<568);
  }
}
console.log('Geography checks passed');
