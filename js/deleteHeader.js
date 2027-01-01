// Clears X-RevenueCat-ETag only for Locket requests so other RevenueCat apps stay untouched.
(function () {
  var headers = $request.headers || {};
  var ua = headers["User-Agent"] || headers["user-agent"] || "";

  if (!ua.includes("Locket")) {
    $done({});
    return;
  }

  var found = false;
  for (var k in headers) {
    if (k.toLowerCase() === "x-revenuecat-etag") {
      headers[k] = "";
      found = true;
    }
  }
  if (!found) {
    headers["X-RevenueCat-ETag"] = "";
  }

  $done({ headers: headers });
})();
