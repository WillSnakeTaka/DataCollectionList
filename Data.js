/*Use arrays to store ordered lists of data.
Use objects to store keyed lists of data.
Use conditional logic to process data.
Use loops to handle repetitive tasks.
Transform data according to specifications.*/

function parseCSV(csvString) {
  const rows = csvString.split('\n'); // Split into rows
  const headerRow = rows.split(','); // Get the header row
  const numColumns = headerRow.length; // Determine the number of columns

  const dataArray = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i].split(',');
    dataArray.push(row);
  }

  const result = [headerRow, ...dataArray]; // Combine header and data rows
  return result;
}

// Example Usage (for testing)
const csvData = `ID,Name,Occupation,Age
42,Bruce,Knight,41
57,Bob,Fry Cook,19
63,Blaine,Quiz Master,58
98,Bill,Doctor’s Assistant,26`;

const parsedData = parseCSV(csvData);
console.log("Part 2 Result:", parsedData);

function transformToObjects(dataArray) {
  const result = [];

  for (let i = 0; i < dataArray.length; i++) {
    const row = dataArray[i];
    const obj = {};
    const headerRow = dataArray; // Get header row

    for (let j = 0; j < headerRow.length; j++) {
      const header = headerRow[j].toLowerCase(); // Convert to lowercase
      obj[header] = row[j];
    }
    result.push(obj);
  }

  return result;
}

// Example Usage (for testing)
const dataArray = parseCSV(csvData); // Assuming you have the parsed data from Part 2
const objectArray = transformToObjects(dataArray);
console.log("Part 3 Result:", objectArray);

function manipulateData(objectArray) {
  // Remove the last element
  objectArray.pop();

  // Insert an object at index 1
  const insertObject = { id: "48", name: "Barry", occupation: "Runner", age: "25" };
  objectArray.splice(1, 0, insertObject);

  // Add an object to the end
  const addObject = { id: "7", name: "Bilbo", occupation: "None", age: "111" };
  objectArray.push(addObject);

  return objectArray;
}

// Example Usage (for testing)
const manipulatedArray = manipulateData(objectArray);
console.log("Part 4 Result:", manipulatedArray);

// Calculate average age
function calculateAverageAge(data) {
    let totalAge = 0;
    let count = 0;

    for (let i = 0; i < data.length; i++) {
        totalAge += parseInt(data[i].age);
        count++;
    }

    return totalAge / count;
}

const averageAge = calculateAverageAge(manipulatedArray);
console.log("Average Age:", averageAge);

function convertToCSV(dataArray) {
  let csvString = dataArray.join(',') + '\n'; // Add header row

  for (let i = 1; i < dataArray.length; i++) {
    const row = dataArray[i];
    csvString += Object.values(row).join(',') + '\n';
  }

  return csvString;
}

// Example Usage (for testing)
const finalCSV = convertToCSV(manipulatedArray);
console.log("Part 5 Result:", finalCSV);
