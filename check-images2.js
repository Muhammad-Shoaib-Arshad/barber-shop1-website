const https = require('https');

// Testing barber/salon specific IDs
const imageIds = [
  // barber/men portraits
  '1552058373-67b9b9a4e5b5', // barber working
  '1560066984177-33921b030f97', // man haircut
  '1547956283-5f73f1b05b55', // barber scissors
  '1583864697784-a0efc8379f70', // barber shop
  '1599566150163-29194dcaad36', // man face (already used, works)
  '1614093302611-ad8c7f939d56', // barber shop interior
  '1599351431202-1e0f01ba7789', // barber tools
  '1621605815971-fbc98d665033', // barber chair
  '1508214751196-bcfd4ca60f91', // man portrait 
  '1531746020798-e6953c6e8e04', // woman portrait (for human instead of dog)
  '1438761681033-6461ffad8d80', // woman smiling
  '1472099645785-5658abf4ff4e', // man professional
  '1670272502246-768d249768ca', // barbershop clip
  '1605497788044-5a32c7078486', // barber on customer
  '1503951914875-452162b0f3f1', // man portrait (already works)
  '1504257432389-52343af06ae3', // barber chair empty
  '1581382575275-97901c2635b7', // barbershop tools
  '1559599101-f09722fb4948', // barber working on hair
  '1522337360788-8b13dee7a37e', // man haircut styling
];

async function checkImages() {
  for (const id of imageIds) {
    const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=100&q=80`;
    await new Promise((resolve) => {
      https.get(url, (res) => {
        console.log(`${res.statusCode} | photo-${id}`);
        resolve();
      }).on('error', (e) => {
        console.log(`ERR | photo-${id}: ${e.message}`);
        resolve();
      });
    });
  }
}

checkImages();
