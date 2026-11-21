// Forwards cw4lk.github.io/book[/anything] to the booking app.
// To move the app to another address, change TARGET here and nowhere else.
var TARGET = "https://book.dojo-krait.ts.net";
var PREFIX = "/book";

(function () {
  var path = window.location.pathname;
  var rest = "";
  if (path === PREFIX || path.indexOf(PREFIX + "/") === 0) {
    rest = path.slice(PREFIX.length);
  } else if (path !== "/" && path !== "/index.html") {
    return; // not a booking path: leave the not-found page showing
  }
  if (rest === "/index.html") rest = "";
  window.location.replace(TARGET + (rest || "/") + window.location.search + window.location.hash);
})();
