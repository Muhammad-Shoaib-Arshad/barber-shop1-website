const https = require('https');

const imageIds = [
  '1622286342621-4bd786c2447c',
  '1507003211169-0a1dd7228f2d',
  '1537225228614-56cc3556d7ed',
  '1501504905252-473c47e087f8',
  '1517849845537-4d257902454a',
  '1585747860715-2ba37e788b70',
  '1621605815971-fbc98d665033',
  '1503951914875-452162b0f3f1',
  '1599566150163-29194dcaad36',
  '1521481546960-930f30c9ce1d',
  '1560066984177-33921b030f97',
  '1583088580009-436f568a865f',
  '1593077309990-2ee2a3177ee1'
];

async function checkImages() {
  for (const id of imageIds) {
    const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=100&q=80`;
    await new Promise((resolve) => {
      https.get(url, (res) => {
        console.log(`${id}: ${res.statusCode}`);
        resolve();
      }).on('error', (e) => {
        console.log(`${id}: error ${e.message}`);
        resolve();
      });
    });
  }
}

checkImages();
