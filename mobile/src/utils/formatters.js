export const currency = (value = 0) => `Rs ${Number(value).toFixed(2)}`;

export const todayLabel = () =>
  new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  });