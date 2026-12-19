// Date fields use YYYY-MM, not guessed day-level precision.
const parseMonth = value => {
  const m = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value || '');
  return m ? { year: Number(m[1]), month: Number(m[2]) } : null;
};
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const label = date => date ? `${months[date.month-1]} ${date.year}` : 'Month YYYY';
export function experienceDates(entry, now = new Date()) {
  const start = parseMonth(entry.startDate);
  const current = entry.endDate === 'Present';
  const end = current ? {year:now.getFullYear(),month:now.getMonth()+1} : parseMonth(entry.endDate);
  const range = `${label(start)} – ${current ? 'Present' : label(end)}`;
  if (!start || !end) return {range,duration:'Duration pending'};
  const elapsed = (end.year-start.year)*12 + end.month-start.month;
  if (elapsed < 0) return {range,duration:'Check date range'};
  const y = Math.floor(elapsed/12), m = elapsed%12;
  const duration = [y ? `${y} year${y===1?'':'s'}` : '', m ? `${m} month${m===1?'':'s'}` : ''].filter(Boolean).join(' ') || 'Less than 1 month';
  return {range,duration};
}
