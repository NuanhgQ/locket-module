// Grants the Gold entitlement locally for Locket responses from RevenueCat.
// Unrelated apps using api.revenuecat.com are passed through unchanged.
(function () {
  try {
    var headers = $request.headers || {};
    var ua = headers["User-Agent"] || headers["user-agent"] || "";

    if (!ua.includes("Locket")) {
      $done({});
      return;
    }

    var obj = JSON.parse($response.body);
    if (!obj || !obj.subscriber) {
      $done({});
      return;
    }

    var productId = "com.ohoang7.premium.yearly";
    var subscription = {
      is_sandbox: false,
      ownership_type: "PURCHASED",
      billing_issues_detected_at: null,
      period_type: "normal",
      expires_date: "2099-12-18T01:04:17Z",
      grace_period_expires_date: null,
      unsubscribe_detected_at: null,
      original_purchase_date: "2024-07-28T01:04:18Z",
      purchase_date: "2024-07-28T01:04:17Z",
      store: "app_store"
    };
    var entitlement = {
      grace_period_expires_date: null,
      purchase_date: "2024-07-28T01:04:17Z",
      product_identifier: productId,
      expires_date: "2099-12-18T01:04:17Z"
    };

    obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
    obj.subscriber.entitlements = obj.subscriber.entitlements || {};
    obj.subscriber.subscriptions[productId] = subscription;
    obj.subscriber.entitlements["Gold"] = entitlement;

    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
})();
