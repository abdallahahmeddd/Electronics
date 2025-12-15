document.getElementById('averageForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const input = document.getElementById('numbers').value;
    const numbers = input.split(',').map(num => parseFloat(num.trim()));
    
    if (numbers.some(isNaN)) {
        document.getElementById('result').innerHTML = 'Please enter valid numbers separated by commas.';
        return;
    }
    
    if (numbers.length === 0) {
        document.getElementById('result').innerHTML = 'Please enter at least one number.';
        return;
    }
    
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    const average = sum / numbers.length;
    const displayAverage = average % 1 === 0 ? average + '.0' : average;
    document.getElementById('result').innerHTML = `The average is: ${displayAverage}`;
});
