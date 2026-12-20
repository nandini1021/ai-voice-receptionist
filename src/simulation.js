export const scenarios = [
  {
    id: 'hours', label: 'Opening hours', type: 'General inquiry', duration: 72,
    summary: 'Guest asks about opening hours',
    conversation: [
      ['Assistant', "Hello, welcome to our restaurant. How can I help?"],
      ['Guest', "What time do you open on Friday?"],
      ['Assistant', "For this demonstration, we're open from 5 pm. Would you like to request a table?"],
      ['Guest', "No, that's all. Thanks!"],
      ['Assistant', "My pleasure. We look forward to seeing you."]]
  },
  {
    id: 'reservation', label: 'Reservation request', type: 'Booking inquiry', duration: 95,
    summary: 'Reservation request for four guests',
    conversation: [
      ['Assistant', "Hello, welcome to our restaurant. How can I help?"],
      ['Guest', "Can I request a table for four this Friday at seven?"],
      ['Assistant', "Absolutely. May I take a name for the request?"],
      ['Guest', "Alex Demo."],
      ['Assistant', "I've noted your request for four guests at seven. It is not a confirmed booking."]]
  },
  {
    id: 'escalation', label: 'Speak to staff', type: 'Escalation', duration: 140,
    summary: 'Guest needs staff follow-up',
    conversation: [
      ['Assistant', "Hello, welcome to our restaurant. How can I help?"],
      ['Guest', "I'd like to arrange a private event. Can you confirm the exact price?"],
      ['Assistant', "I don't have a confirmed price for that. A team member will follow up with the details."],
      ['Guest', "That would be great, thank you."]]
  }
];

export function makeEvent(scenario, now = new Date(), sequence = 1) {
  const transcript = scenario.conversation.map(([speaker,text]) => speaker + ': ' + text).join('\n');
  const start = new Date(now.getTime() - scenario.duration * 1000);
  return {body:{message:{type:'end-of-call-report',call:{id:'PORTFOLIO-'+sequence,customer:{number:'Demo guest '+sequence}},
    startedAt:start.toISOString(),endedAt:now.toISOString(),durationSeconds:scenario.duration,
    analysis:{summary:scenario.summary},artifact:{transcript}}}};
}
export function processEvent(event) {
  const m = event?.body?.message;
  if (!m || m.type !== 'end-of-call-report') return null;
  const transcript=String(m.artifact?.transcript ?? m.transcript ?? '');
  const start=Date.parse(m.startedAt ?? m.call?.startedAt ?? '');
  const end=Date.parse(m.endedAt ?? m.call?.endedAt ?? '');
  const raw=m.durationSeconds;
  const seconds=raw!==null&&raw!==undefined&&raw!==''?Number(raw):NaN;
  const duration=Number.isFinite(seconds)&&seconds>=0?Math.round(seconds):Number.isFinite(start)&&Number.isFinite(end)&&end>=start?Math.round((end-start)/1000):null;
  const timestamp=Number.isFinite(start)?new Date(start):Number.isFinite(end)?new Date(end):null;
  const row={Date:timestamp?timestamp.toISOString().slice(0,10):'',Time:timestamp?timestamp.toISOString().slice(11,19):'',
    'Caller Number':String(m.call?.customer?.number??m.customer?.number??''),Duration:duration,Summary:String(m.analysis?.summary??m.summary??''),Transcript:transcript,'Recording URL':''};
  const needsEscalation=/\bteam\b/i.test(transcript);
  return {callId:String(m.call?.id??''),row,needsEscalation,alert:needsEscalation?{simulated:true,recipient:'staff@example.invalid',subject:'Follow-up needed — demo call'}:null};
}
