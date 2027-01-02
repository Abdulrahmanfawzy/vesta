// UTC keeps the date from shifting with the server time zone
export function formatDate(value: string) {
    const date = new Date(value);
    return `${date.getUTCDate()}-${date.getUTCMonth() + 1}-${date.getUTCFullYear()}`;
  }
  