import format from 'date-fns/format';
import parseISO from 'date-fns/parseISO';

export const trimMessage = (content = '', maxLength = 60) => {
  if (content.length > maxLength) {
    return `${content.substring(0, maxLength)}...`;
  }
  return content;
};

export const getParsedDate = date => {
  if (!date) {
    return '';
  }

  // The UTC day, so the HTML built in CI and a browser in another time zone
  // render the same text; React 18 fails hydration on a mismatch.
  const parsedDate = format(parseISO(date.slice(0, 10)), 'MMM dd, yyyy');
  return parsedDate;
};
