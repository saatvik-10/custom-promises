//promisified function of setTimeout

function setTimeoutPromisified(delay) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      resolve();
    }, delay);
  });
}

setTimeoutPromisified(5000).then(function () {
  console.log('5 seconds passed');
});
