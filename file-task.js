const fs = require('fs');

fs.writeFile('welcome.txt', 'Hello Node', (err) => {
    if (err) throw err;
    console.log('welcome.txt created!');

    fs.readFile('welcome.txt', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading welcome.txt:', err.message);
            fs.writeFile('welcome.txt', 'Content from welcome.txt', (e) => {
                if (e) console.error(e);
                else {
                    console.log('Created welcome.txt for demonstration.');
                    fs.readFile('welcome.txt', 'utf8', (err2, data2) => {
                        if (err2) console.error(err2);
                        else console.log('Data from welcome.txt:', data2);
                    });
                }
            });
        } else {
            console.log('Data from welcome.txt:', data);
        }
    });
});
