// Entirely fictional fixtures. No client records or real recordings.
export function getDemoCalls(now = new Date()) {
  const date = (offset) => {
    const day = new Date(now);
    day.setUTCDate(day.getUTCDate() - offset);
    return day.toISOString().slice(0, 10);
  };
  const calls = [
    [0, "18:42", "Guest 001", "2:14", "Reservation request for four guests", "Guest: Could I request a table for four this Friday?\nAssistant: Certainly. I can record your requested time and party size for the team to confirm."],
    [0, "17:25", "Guest 002", "1:36", "Question about vegetarian options", "Guest: Do you offer vegetarian dishes?\nAssistant: Yes, I can share general menu information and ask the team to confirm today's options."],
    [0, "14:08", "Guest 003", "0:03", "Missed call", ""],
    [0, "12:11", "Guest 004", "3:05", "Private event inquiry", "Guest: Can I enquire about a birthday dinner?\nAssistant: Of course. I can note your party size and preferred date and pass your request to staff."],
    [1, "20:14", "Guest 005", "0:54", "Opening hours inquiry", "Guest: What time are you open?\nAssistant: I can help with general opening hours."],
    [1, "18:01", "Guest 006", "2:42", "Reservation amendment request", "Guest: I'd like to change my booking time.\nAssistant: I can pass your amendment request to the reservations team."],
    [1, "15:36", "Guest 007", "0:02", "No answer", ""],
    [2, "19:22", "Guest 008", "1:48", "Accessibility inquiry", "Guest: Is there accessible seating?\nAssistant: I can ask the team to confirm the most suitable arrangements."],
  ];
  return calls.map(([offset, time, caller, duration, summary, transcript]) => ({
    Date: date(offset), Time: time, "Caller Number": caller, Duration: duration,
    Summary: summary, Transcript: transcript, "Recording URL": "",
  }));
}
