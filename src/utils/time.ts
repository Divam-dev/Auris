export function parseTime(time: string): number | null {
  let seconds: number;

  if (/^\d+s?$/i.test(time)) {
    seconds = Number.parseInt(time, 10);
  } else if (/^\d+(?::[0-5]?\d)?:[0-5]\d$/.test(time)) {
    seconds = time.split(':').reduce((total, part) => total * 60 + Number(part), 0);
  } else {
    return null;
  }

  const milliseconds = seconds * 1000;

  return Number.isSafeInteger(milliseconds) ? milliseconds : null;
}
