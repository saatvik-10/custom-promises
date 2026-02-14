import fs from 'fs';

//promisified function of fs.readFile
function fsReadFilePromisified(fileName, encoding) {
  return new Promise(function (resolve, reject) {
    fs.readFile(fileName, encoding, function (err, data) {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
}

fsReadFilePromisified('a.txt', 'utf-8')
  .then(function (data) {
    console.log(data);
  })
  .catch(function (err) {
    console.error('Err reading file', err);
  });

async function main() {
  let f1 = await fsReadFilePromisified('a.txt', 'utf-8');
  let f2 = await fsReadFilePromisified('b.txt', 'utf-8');

  console.log(f1);
  console.log(f2);
}

main();
