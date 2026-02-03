// Formatting utility functions

// Format currency
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return `${currency} ${amount.toLocaleString()}`;
}

// Format number with K, M suffix
export function formatCompactNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

// Format date
export function formatDate(date: Date | string, locale: string = 'en-US'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Format rating
export function formatRating(rating: number, maxRating: number = 10): string {
  return `${rating.toFixed(1)}/${maxRating}`;
}

// Format Date to Day (dd-mm-yyyy → Day, D M Y)
export function formatDateToDay(dateStr: string, sortDay?:boolean) {
  if (!dateStr) return "";
  // const [d, m, y] = dateStr.split("-").map(Number);

  const parts = dateStr.split("-");
  if (parts.length !== 3) return "";

  const [d, m, y] = parts.map(Number);
  if (!d || !m || !y) return "";  

  const date = new Date(Date.UTC(y, m - 1, d));
  if (isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-GB", {
    weekday: sortDay ? "short" : "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}
