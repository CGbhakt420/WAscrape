const fs = require("fs");
const { PrismaClient } = require("@prisma/client");
const path = require("path");

const prisma = new PrismaClient();

// add your files here
const FILES = [
  "C:/Users/sanch/Downloads/group1.txt",
  "C:/Users/sanch/Downloads/group2.txt",
  "C:/Users/sanch/Downloads/group3.txt"
];

const BATCH_SIZE = 50;


async function main() {
  try {
    const allNumbers = new Set();

    console.log("Reading files...");

    // Read all files
    for (const file of FILES) {
      const filePath = file;

      if (!fs.existsSync(filePath)) {
        console.log(`File not found: ${file}`);
        continue;
      }

      const content = fs.readFileSync(filePath, "utf8");

      // Extract 10–15 digit numbers (India numbers + country code etc)
      const matches = content.match(/\d{10,15}/g);

      if (matches) {
        matches.forEach(num => allNumbers.add(num));
      }
    }

    console.log(`\nFound ${allNumbers.size} unique numbers`);
    console.log("Inserting into database...\n");

    const numbersArray = [...allNumbers];

    // Batch insert with upsert (SQLite safe)
    for (let i = 0; i < numbersArray.length; i += BATCH_SIZE) {
      const batch = numbersArray.slice(i, i + BATCH_SIZE);

      await Promise.all(
        batch.map(phone =>
          prisma.contact.upsert({
            where: { phone },
            update: {}, // do nothing if exists
            create: { phone }
          })
        )
      );

      console.log(
        `Inserted ${Math.min(i + batch.length, numbersArray.length)}/${
          numbersArray.length
        }`
      );
    }

    console.log("\ All numbers inserted successfully!");
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await prisma.$disconnect();
  }
}

main();