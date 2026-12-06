"use strict";

const scene = document.querySelector("#scene");
const art = scene.getContext("2d");
const villageBase = .90;
const impactHeight = .815;
const launchHeight = .845;
const shoreColors = ["#f3d996", "#ffe4a8", "#fff1bd"];
const tulipColors = ["#ed6287", "#fbac53", "#a486e4", "#fff3ad"];
const houseColors = [
  ["#f6c37c", "#e98773", "#fff0bc"],
  ["#f394a3", "#f7ce7e", "#c5e1f7"],
  ["#f0a082", "#f6d886", "#f9cfbd"],
  ["#f6d69d", "#efa88b", "#fff3c9"],
];

function shape(fill, points, stroke, weight = 2) {
  art.beginPath();
  points.forEach(([x, y], i) => i ? art.lineTo(x, y) : art.moveTo(x, y));
  art.closePath();
  art.fillStyle = fill;
  art.fill();
  if (stroke) {
    art.strokeStyle = stroke;
    art.lineWidth = weight;
    art.lineJoin = "round";
    art.stroke();
  }
}

function oval(fill, x, y, rx, ry) {
  art.beginPath();
  art.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
  art.fillStyle = fill;
  art.fill();
}

function box(fill, x, y, width, height, radius = 0, stroke) {
  art.beginPath();
  art.roundRect(x, y, width, height, radius);
  art.fillStyle = fill;
  art.fill();
  if (stroke) {
    art.strokeStyle = stroke;
    art.lineWidth = 2;
    art.stroke();
  }
}

function drawCloud(x, y, size) {
  oval("#ffffffd9", x, y, 35 * size, 12 * size);
  oval("#ffffffd9", x - 13 * size, y - 9 * size, 15 * size, 12 * size);
  oval("#ffffffd9", x + 7 * size, y - 13 * size, 19 * size, 16 * size);
}

function drawFields(width, height) {
  const sky = art.createLinearGradient(0, 0, 0, height * .83);
  sky.addColorStop(0, "#9cd7fa");
  sky.addColorStop(1, "#e1f7ec");
  box(sky, 0, 0, width, height);

  const sunSize = Math.min(width * .065, 37);
  oval("#fff5c28c", width * .83, height * .18, sunSize * 1.37, sunSize * 1.37);
  oval("#ffdc7f", width * .83, height * .18, sunSize, sunSize);
  drawCloud(width * .14, height * .17, Math.min(1.35, width / 480));
  drawCloud(width * .47, height * .34, Math.min(1.1, width / 530));
  drawCloud(width * .84, height * .46, Math.min(.95, width / 560));

  oval("#a4d5ad", width * .15, height * .84, width * .55, height * .17);
  oval("#b6dfbc", width * .65, height * .82, width * .52, height * .12);
  box("#66c4e3", width * .72, height * .735, width * .28, height * .265);
  oval(shoreColors[0], width * .72, height * 1.13, width * .39, height * .36);
  oval(shoreColors[1], width * .70, height * 1.13, width * .38, height * .33);
  oval(shoreColors[2], width * .83, height * .99, width * .16, height * .09);
  oval("#95c975", width * .23, height * 1.02, width * .58, height * .29);
  oval("#79b665", width * .08, height * 1.09, width * .53, height * .24);
  oval("#b4db7e", width * .42, height * 1.09, width * .33, height * .22);

  for (let i = 0; i < 6; i++) {
    const x = width * (.82 + (i % 3) * .065);
    const y = height * (.76 + Math.floor(i / 3) * .035);
    box("#dbf8fc", x, y, Math.max(8, width * .029), 2, 1);
  }
  for (let i = 0; i < 5; i++) {
    const x = width * (.82 + i * .035);
    const y = height * (.94 + (i % 2) * .027);
    oval("#d4ac69", x, y, 2.8, 1.4);
  }
}

function drawMill(x, y, size, angle) {
  art.save();
  art.translate(x, y);
  art.scale(size, size);
  oval("#598d5a50", 0, 1, 25, 5);
  shape("#e5c4a0", [[-20, 0], [-13, -43], [13, -43], [20, 0]], "#624d4d");
  shape("#8d5968", [[-17, -42], [0, -60], [17, -42]], "#624d4d");
  box("#694951", -5, -24, 10, 23, 3);
  box("#fff5bb", -4, -35, 8, 8, 2);
  art.translate(0, -42);
  art.rotate(angle);
  for (let i = 0; i < 4; i++) {
    box("#61535e", -1, -44, 3, 42, 1);
    box("#ffecd4", 2, -43, 9, 29, 1, "#685863");
    for (let n = 0; n < 3; n++) box("#91767f", 3, -36 + n * 7, 7, 1);
    art.rotate(Math.PI / 2);
  }
  oval("#6c5158", 0, 0, 4, 4);
  art.restore();
}

function drawTulip(x, y, size, color) {
  art.save();
  art.translate(x, y);
  art.scale(size, size);
  box("#447d53", -1, -14, 2, 16, 1);
  shape("#4e9551", [[0, -3], [-9, -10], [-7, -4], [0, 0]]);
  shape("#5ba362", [[0, -5], [8, -12], [7, -6], [0, -2]]);
  shape(color, [[-7, -23], [-2, -19], [0, -24], [3, -19], [7, -23], [6, -15], [2, -12], [-2, -12], [-6, -15]]);
  art.restore();
}

function drawHouse(x, y, height, width, color, roof, steps) {
  box(color, x - width / 2, y - height, width, height, 2, "#744d50");
  if (steps) {
    shape(roof, [[x-width/2-2,y-height], [x-width/2+2,y-height-7],
      [x-7,y-height-7], [x-7,y-height-13], [x+7,y-height-13],
      [x+7,y-height-7], [x+width/2-2,y-height-7], [x+width/2+2,y-height]], "#744d50");
  } else {
    shape(roof, [[x-width/2-3,y-height], [x,y-height-17], [x+width/2+3,y-height]], "#744d50");
  }
  box("#fff6bc", x - width / 2 + 5, y - height + 6, 6, 8, 1, "#744d50");
  box("#fff6bc", x + width / 2 - 11, y - height + 6, 6, 8, 1, "#744d50");
  box("#825659", x - 3.5, y - 12, 7, 12, 2);
}

function drawVillage(x, y, size, colors) {
  art.save();
  art.translate(x, y);
  art.scale(size, size);
  oval("#65794c44", 0, 1, 45, 7);
  drawHouse(-24, 0, 25, 25, colors[0], "#a85257", false);
  drawHouse(23, 0, 24, 24, colors[2], "#67739c", false);
  drawHouse(0, 0, 33, 25, colors[1], "#a85c53", true);
  art.restore();
}

function drawPlayer(x, y, size) {
  art.save();
  art.translate(x, y);
  art.scale(size, size);
  oval("#55794c55", 1, 3, 55, 10);
  box("#46678d", -38, -31, 24, 27, 8, "#3b4e6d");
  box("#46678d", -35, -7, 6, 13, 2);
  box("#46678d", -20, -7, 6, 13, 2);
  shape("#385182", [[-29,-15], [-14,-15], [1,-8], [0,3], [-9,3], [-12,-6], [-28,-6]]);
  oval("#f37e74", -4, 4, 8, 3.8);
  box("#faac67", -28, -38, 21, 25, 8, "#a96454");
  oval("#c5815b", -17, -40, 4, 7);
  oval("#edb183", -17, -55, 13, 16);
  oval("#edb183", -5, -53, 5, 5);
  oval("#6d4c43", -22, -66, 13, 7);
  oval("#6d4c43", -28, -60, 6, 9);
  oval("#6d4c43", -13, -65, 6, 5);
  oval("#413a44", -11, -56, 1.4, 1.7);
  oval("#cc796e", -11, -50, 2.6, 1.5);
  shape("#edb183", [[-15,-31], [-9,-30], [2,-24], [9,-24], [9,-20], [-1,-20], [-17,-26]]);
  box("#8f6954", 2, -19, 5, 24, 2);
  box("#8f6954", 32, -19, 5, 24, 2);
  box("#b48862", -3, -22, 46, 5, 2, "#905e49");
  shape("#344d71", [[9,-23], [14,-43], [39,-43], [35,-23]], "#263956");
  shape("#80dfef", [[13,-26], [17,-40], [36,-40], [33,-26]]);
  box("#6f8da7", 4, -25, 32, 3, 1);
  art.restore();
}

function drawRocket(x, y, angle, scale) {
  art.save();
  art.translate(x, y);
  art.rotate(angle);
  art.scale(scale, scale);
  shape("#ffc555", [[-9, -4], [-20, 0], [-9, 4]]);
  shape("#eb756b", [[-4, -3], [-10, -8], [-12, -3], [-10, 0]]);
  shape("#eb756b", [[-4, 3], [-10, 8], [-12, 3], [-10, 0]]);
  shape("#fff2dd", [[-10,-4], [3,-4], [12,0], [3,4], [-10,4]], "#3e507a", 1.5);
  oval("#65ccea", 0, 0, 2.8, 2.8);
  art.restore();
}

function drawRocketFlight(rocket, width, height, time, scale, still, lanes) {
  const progress = Math.min(1, (time - rocket.start) / rocket.duration);
  const startX = width * .51;
  const startY = height * launchHeight;
  const targetX = width * lanes[rocket.problem.lane];
  const targetY = height * rocket.problem.y;
  const dx = targetX - startX;
  const dy = targetY - startY;

  if (still) {
    drawRocket(startX + dx * progress, startY + dy * progress, Math.atan2(dy, dx), scale);
    return;
  }

  // The animation rises from the launch point before curving towards the sum.
  const turnX = targetX - dx * .28;
  const riseY = startY - height * .21;
  const approachY = Math.min(targetY + height * .10, startY - height * .08);
  function point(t) {
    const u = 1 - t;
    return [
      u ** 3 * startX + 3 * u ** 2 * t * startX + 3 * u * t ** 2 * turnX + t ** 3 * targetX,
      u ** 3 * startY + 3 * u ** 2 * t * riseY + 3 * u * t ** 2 * approachY + t ** 3 * targetY,
    ];
  }

  for (let i = 7; i >= 1; i--) {
    const t = progress - i * .024;
    if (t <= 0) continue;
    const [x, y] = point(t);
    const radius = scale * (2 + i * .37);
    oval(i < 3 ? "#fff0b9bb" : "#ffffff88", x, y, radius, radius);
  }
  const [x, y] = point(progress);
  const [nextX, nextY] = point(Math.min(1, progress + .01));
  drawRocket(x, y, Math.atan2(nextY - y, nextX - x), scale);
}

function drawBurst(x, y, age, dust, scale) {
  art.save();
  art.globalAlpha = Math.max(0, 1 - age);
  const colors = dust ? ["#c59b75", "#ead2b1", "#ffffff"] : ["#ffb249", "#ffe37d", "#fff8d5", "#ed818f"];
  for (let i = 0; i < 12; i++) {
    const angle = i * Math.PI / 6;
    const spread = age * (23 + (i % 3) * 7) * scale;
    const radius = (dust ? 8 + age * 6 : 4 - age * 2) * scale;
    oval(colors[i % colors.length], x + Math.cos(angle) * spread,
      y + Math.sin(angle) * spread - (dust ? age * 13 * scale : 0), radius, radius);
  }
  art.restore();
}

function paintScene({ width, height, ratio, villageStates, lanes, time, rockets, bursts, still }) {
  if (!width || !height) return;
  art.setTransform(ratio, 0, 0, ratio, 0, 0);
  drawFields(width, height);
  const size = Math.min(1.22, Math.max(.54, width / 760));
  const wind = still ? .45 : .45 + time * .24;
  drawMill(width * .235, height * .78, size * 1.07, wind);
  drawMill(width * .57, height * .76, size * .72, wind + .8);

  for (let i = 0; i < 28; i++) {
    const x = width * (.026 + i * .026);
    const y = height * (.96 + (i % 3) * .013);
    drawTulip(x, y, size * (.75 + (i % 4) * .09), tulipColors[i % tulipColors.length]);
  }

  for (const [lane, active] of villageStates.entries()) {
    if (active) drawVillage(width * lanes[lane], height * villageBase, size, houseColors[lane]);
  }
  drawPlayer(width * .50, height * .95, size * 1.16);

  for (const rocket of rockets) {
    drawRocketFlight(rocket, width, height, time, size, still, lanes);
  }
  for (const burst of bursts) {
    drawBurst(width * burst.x, height * burst.y, (time - burst.start) / burst.duration, burst.dust, size);
  }
}
