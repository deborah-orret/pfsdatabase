
const fs = require('fs');
const csv = require('csv-parser');

const database = {
  mentees: [],
  mentors: []
};

function readCSV(filePath, targetArray) {
  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        targetArray.push(row);
      })
      .on('end', () => resolve())
      .on('error', (error) => reject(error));
  });
}

async function loadData() {
  try {
    await readCSV('./mentees.csv', database.mentees);
    await readCSV('./mentors.csv', database.mentors);

    console.log("Data Loaded Successfully!\n");
    console.log(JSON.stringify(database, null, 2));

    console.log("\nTotal Mentees:", database.mentees.length);
    console.log("Total Mentors:", database.mentors.length);

  } catch (error) {
    console.error("Error loading CSV files:", error);
  }
}

loadData();

function return_feeder_school(feeder_school) {

}
