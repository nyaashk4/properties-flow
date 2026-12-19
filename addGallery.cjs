const fs = require("fs");
const path = "./public/db.json";

const data = JSON.parse(fs.readFileSync(path, "utf-8"));

const imagePool = [
  "/images/flat-1.jpg",
  "/images/flat-2.jpg",
  "/images/flat-3.jpg",
  "/images/flat-4.jpg",
  "/images/flat-5.jpg",
];

fs.copyFileSync(path, "./db.backup.json");

data.properties.forEach((property, index) => {
  const main = imagePool[index % imagePool.length];
  const otherImages = imagePool.filter((url) => url !== main);
  property.image = main;
  property.images = [
    main,
    otherImages[index % otherImages.length],
    otherImages[(index + 1) % otherImages.length],
  ];
});

fs.writeFileSync(path, JSON.stringify(data, null, 2), "utf-8");
