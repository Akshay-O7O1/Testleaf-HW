function getUserData(callback) {
  setTimeout(function() {
    callback();
  }, 3000);
}

function showMessage() {
  console.log("Call Back Function");
}

getUserData(showMessage);
