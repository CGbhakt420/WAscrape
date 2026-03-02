const fs = require("fs");

const files = ["group1.txt", "group2.txt", "group3.txt"]; // add files
const allNumbers = new Set();

files.forEach(file => {
  const data = fs.readFileSync(file, "utf8");

  data.split("\n").forEach(num => {
    const clean = num.replace(/\D/g, "");
    if (clean) allNumbers.add(clean);
  });
});

fs.writeFileSync(
  "merged_unique_numbers.txt",
  [...allNumbers].join("\n")
);

console.log("Unique numbers:", allNumbers.size);