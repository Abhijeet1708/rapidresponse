self.addEventListener('push', function (event) {
  if (event.data) {
    let payload = {};
    try {
      payload = event.data.json();
    } catch (e) {
      payload = { title: 'Emergency Alert', body: event.data.text() };
    }

    const title = payload.title || 'Incoming Priority Alert';
    const options = {
      body: payload.body || 'New incident reported needing immediate attention.',
      icon: '/icon.png',
      badge: '/badge.png',
      vibrate: [200, 100, 200, 100, 500],
      tag: 'incident-alert',
      renotify: true, // Forces sound/vibration even if a notification with same tag exists
      requireInteraction: true // Stays on screen till dismissed
    };

    event.waitUntil(self.registration.showNotification(title, options));
  }
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  
  // This opens the dashboard when the notification is clicked.
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
      for (let i = 0; i < clientList.length; i++) {
        let client = clientList[i];
        if (client.url.includes('/dashboard') && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow('/dashboard');
      }
    })
  );
});
