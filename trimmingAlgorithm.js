const fs = require('fs');

//trimFile sync approach
function trimFileSync(fileName, func) {
  const content = fs.readFileSync(fileName, 'utf-8');
  const trimmedFile = content.trim();

  fs.writeFileSync(fileName, trimmedFile);
}

trimFileSync('c.txt');

//trimFile async callback approach
function trimFile(fileName, func) {
  fs.readFile(fileName, 'utf-8', function (err, content) {
    const trimmedFile = content.trim();
    fs.writeFile(fileName, trimmedFile, function () {
      func();
    });
  });
}

trimFile('c.txt', function () {
  console.log('File contents trimmed successfully');
});

//promisified approach (no async-await)
function trimFilePromisified(fileName) {
  return new Promise(function (resolve, reject) {
    fs.readFile(fileName, 'utf-8', function (err, data) {
      if (err) {
        reject(err);
      } else {
        const trimFile = data.trim();
        fs.writeFile(fileName, trimFile, function (err, data) {
          if (err) {
            reject(err);
          } else {
            resolve(data);
          }
        });
      }
    });
  });
}

trimFilePromisified('c.txt')
  .then(function () {
    console.log('File trimmed successfully');
  })
  .catch(function (err) {
    console.log('Err trimming content', err);
  });

//promisified approach (async-await)
async function main() {
  try {
    await trimFilePromisified('c.txt');
    console.log('File trimmed successfully');
  } catch (err) {
    console.log('Err trimming content', err);
  }
}

main();

//if both functions are promise based, them writing a simple async-await will do the trick...no need of creating a new promise class
