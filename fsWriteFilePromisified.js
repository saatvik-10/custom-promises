import fs from 'fs'

//promisified function of fs.writeFile
function fsWriteFilePromisified(fileName, content) {
  return new Promise(function (resolve, reject) {
    fs.writeFile(fileName, content, function (err, data) {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
}

fsWriteFilePromisified('b.txt', 'hello world')
  .then(function () {
    console.log('File written successfully');
  })
  .catch(function (err) {
    console.log('Err writing file', err);
  });
