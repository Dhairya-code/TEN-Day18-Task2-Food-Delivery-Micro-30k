export function generate30kOrders(count = 30000) {
  const n = typeof count === 'number' && Number.isFinite(count) && count > 0
    ? Math.min(Math.floor(count), 100000)
    : 0;
  const restaurants = ['Spice Route', 'Urban Pizza', 'Noodle House', 'Green Bowl', 'Tandoor Hub'];
  const statuses = ['Preparing', 'Picked Up', 'On the Way', 'Delivered'];
  const list = new Array(n);
  for (let i = 0; i < n; i++) {
    list[i] = {
      id: `ORD-${30000 + i}`,
      restaurant: restaurants[i % restaurants.length],
      status: statuses[i % statuses.length],
      etaMins: 10 + (i % 35)
    };
  }
  return list;
}

export function validateToast(message, maxLen = 120) {
  if (typeof message !== 'string') return { valid: false, text: '', error: 'Toast must be a string.' };
  const trimmed = message.trim();
  if (!trimmed) return { valid: false, text: '', error: 'Toast cannot be empty.' };
  if (trimmed.length > maxLen) return { valid: false, text: '', error: `Toast exceeds ${maxLen} characters.` };
  return { valid: true, text: trimmed };
}
