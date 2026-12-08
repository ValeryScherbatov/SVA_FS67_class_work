const count = 5;
const min = 1;
const max = 36;

/* Helper function: Check if the value is a positive integer */
function isPositiveInteger(value) {
    // Check if the value is a positive integer
    if(typeof value === 'number' && Number.isInteger(value) && value > 0)
        return true;
    return false;
}

/* 1. Requirements: Get a random integer between min and max (inclusive) 
   - get a random number between min and max
   - ensure that the number is a positive integer
   - throw an error if min or max are not positive integers or if min is greater than or equal to max
*/
function getRandomNumber(min, max) {
    if(!isPositiveInteger(min) || !isPositiveInteger(max) || min >= max)
        {
            //console.error("Invalid min or max values.");
            throw new RangeError("Invalid min or max values: both must be positive integers and min must be less than max.");
        }
    return Math.floor(min + Math.random() * (max - min + 1));
}

/* Helper function: Generate an array of unique random numbers */
function setUniqueRandomNumbersToArray(count, min, max) {
    const unique_numbers = [];
    while(unique_numbers.length < count) {
        const random_number = getRandomNumber(min, max);
        if(!unique_numbers.includes(random_number)) {
            unique_numbers.push(random_number);
        }
    }
    return unique_numbers;
}

/* 2. Requirements: Get Sport Loto numbers between min and max (inclusive) 
   - generate random numbers between min and max
   - ensure that the numbers are unique
   - return an array of numbers sorted in ascending order
*/
function getSportLotoNumbers(count, min, max){
    numbers = setUniqueRandomNumbersToArray(count, min, max);
    // Sort in Ascending order if max>min=true (-1 is remains in the same order), else 1 swap between max and min values
    numbers.sort((max, min) => max>min ? -1 : 1); 
    return numbers;
}

/* 3. Requirements: Create a Statistic function that takes an array of numbers and returns an object  
    - min_value: the minimum number in the array
    - max_value: the maximum number in the array
    - average: the average of all numbers in the array
    - count_odd: the count of odd numbers in the array
    - count_even: the count of even numbers in the array
*/
function Statistic(numbers){
    const min_value = Math.min(...numbers);
    const max_value = Math.max(...numbers);
    const average = Math.round((numbers.reduce((sum, num) => sum + num, 0) / numbers.length) * 10) / 10; // Round to 1 decimal place
    const count_odd = numbers.reduce((acc, num) => num % 2 !== 0 ? acc + 1 : acc, 0);
    const count_even = numbers.reduce((acc, num) => num % 2 === 0 ? acc + 1 : acc, 0);
    // const count_odd = numbers.filter(num => num % 2 !== 0).length;
    // const count_even = numbers.filter(num => num % 2 === 0).length;

    return{
        min_value: min_value,
        max_value: max_value,
        average: average,
        count_odd: count_odd,
        count_even: count_even
    }
}
/* 4. Requirements: Create a formatStatistic function that takes a statistic object and returns a formatted string
    - format the statistic object into a string with each property on a new line
    - return the formatted string
*/
function formatStatisticMap(statistic) {
    // 1. convertin each key-value pair [key, value] in a string
    const lines = Object.entries(statistic).map(([key, value]) => {
        return `${key}: ${value}`;
    });

    // 2. join lines with newline character and return the result
    return lines.join('\n');
}

function formatStatistic(statistic) {
    const lines = []; // 1. generate an empty array to hold the formatted lines

    // 2. iteration over the object and add each line to the array in the format "key: value"
    Object.entries(statistic).forEach(([key, value]) => {
        lines.push(`${key}: ${value}`);
    });

    // 3. join the array into a single string with newline characters and return it
    return lines.join('\n');
}

/* 4. Requirements: runSportloto(),
   - getting five random numbers between 1 and 36
   - calculate the statistics of the numbers
   - format the statistics into a string
   - Show the result in the console with alert
*/
function runSportloto() {
    const sportLotoNumbers = getSportLotoNumbers(count, min, max);
    const statistic = Statistic(sportLotoNumbers);
    
    const formattedMapStatistics = formatStatisticMap(statistic);
    const formattedStatistics = formatStatistic(statistic);
    
    const numbersList = sportLotoNumbers.join(', ');
    
    const resultMessage = `\nSportloto numbers:\n${numbersList}\n\nStatistics:\n${formattedStatistics}`;
    const resultMessageMap = `\nSportloto numbers:\n${numbersList}\n\nStatistics:\n${formattedMapStatistics}`;
    
    console.log("Formatted with forEach:\n" + resultMessage);
    console.log("Formatted with map:\n" + resultMessageMap);
    
    alert(resultMessage);
    alert(resultMessageMap);
}


runSportloto();

// let sportLotoNumbers = getSportLotoNumbers(count, min, max);
// console.log("Sport Loto Numbers: " + sportLotoNumbers.join(", "));
// console.log("Statistics: ", Statistic(sportLotoNumbers));
// const statistic = Statistic(sportLotoNumbers);
// formatStatistics(statistic);