/**
 * calendarExport.js
 * 클래식 공연 일정을 Google Calendar 및 표준 .ics 파일(Apple/Samsung/Outlook)로 내보내기
 */

function parseConcertStartEndKst(concert) {
  const cleanDate = String(concert?.date || '').replace(/[^0-9]/g, '').slice(0, 8);
  if (cleanDate.length !== 8) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const ymd = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
    return { start: `${ymd}T193000`, end: `${ymd}T213000` };
  }

  const timeMatch = String(concert?.time || '19:30').match(/(\d{1,2}):(\d{2})/);
  const startHour = timeMatch ? Math.min(23, Number(timeMatch[1])) : 19;
  const startMin = timeMatch ? Math.min(59, Number(timeMatch[2])) : 30;
  const endHour = Math.min(23, startHour + 2);
  const pad = (n) => String(n).padStart(2, '0');

  return {
    start: `${cleanDate}T${pad(startHour)}${pad(startMin)}00`,
    end: `${cleanDate}T${pad(endHour)}${pad(startMin)}00`
  };
}

function buildConcertCalendarDetails(concert, ticketUrl) {
  const lines = [];
  if (Array.isArray(concert?.performers) && concert.performers.length > 0) {
    lines.push(`출연: ${concert.performers.join(', ')}`);
  }
  if (Array.isArray(concert?.pieces) && concert.pieces.length > 0) {
    lines.push('프로그램:');
    concert.pieces.slice(0, 8).forEach((p) => lines.push(`- ${p}`));
  }
  if (ticketUrl) {
    lines.push(`예매/상세: ${ticketUrl}`);
  }
  return lines.join('\n');
}

export function buildGoogleCalendarUrl(concert, ticketUrl = '') {
  const { start, end } = parseConcertStartEndKst(concert);
  const title = concert?.title || '클래식 연주회';
  const location = [concert?.venue, concert?.hall].filter(Boolean).join(' ');
  const details = buildConcertCalendarDetails(concert, ticketUrl);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    ctz: 'Asia/Seoul',
    location,
    details
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcsText(text) {
  return String(text || '')
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

export function buildConcertIcsContent(concert, ticketUrl = '') {
  const { start, end } = parseConcertStartEndKst(concert);
  const uid = `${concert?.id || Date.now()}@classicalender.art`;
  const title = escapeIcsText(concert?.title || '클래식 연주회');
  const location = escapeIcsText([concert?.venue, concert?.hall].filter(Boolean).join(' '));
  const description = escapeIcsText(buildConcertCalendarDetails(concert, ticketUrl));
  const dtStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CLASSICALENDER//Concert Schedule//KO',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;TZID=Asia/Seoul:${start}`,
    `DTEND;TZID=Asia/Seoul:${end}`,
    `SUMMARY:${title}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
}

export function downloadConcertIcs(concert, ticketUrl = '') {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const ics = buildConcertIcsContent(concert, ticketUrl);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = String(concert?.date || 'concert').replace(/[^0-9-]/g, '');
  a.href = url;
  a.download = `classicalender-${safeName}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
