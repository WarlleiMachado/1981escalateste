import { Availability, Appointment, BlockedSlot } from '../types';
import { getDay, parse, addMinutes, format, isSameDay, isAfter, isBefore, differenceInDays, getDate, getMonth, getYear, startOfDay, parseISO, areIntervalsOverlapping } from 'date-fns';

export function getAvailableSlotsForDate(date: Date, rules: Availability[], existingAppointments: Appointment[], blockedSlots: BlockedSlot[]): string[] {
  const dayOfWeek = getDay(date);
  const dayOfMonth = getDate(date);
  const targetDateStart = startOfDay(date);

  const applicableRules = rules.filter(rule => {
    const { frequency, interval, byDay, byMonthDay, endType, endDate, count } = rule.recurrenceRule;
    const ruleStartDate = rule.specificDate ? startOfDay(new Date(rule.specificDate)) : startOfDay(new Date());

    if (isBefore(targetDateStart, ruleStartDate)) return false;

    if (endType === 'on' && endDate && isAfter(targetDateStart, startOfDay(new Date(endDate)))) {
      return false;
    }

    const diff = differenceInDays(targetDateStart, ruleStartDate);
    if (diff < 0) return false;

    if (endType === 'after' && count) {
        let occurrences = 0;
        if (frequency === 'daily') occurrences = Math.floor(diff / interval) + 1;
        if (frequency === 'weekly') occurrences = Math.floor(diff / (7 * interval)) + 1;
        // More complex calculations for monthly/yearly needed for accuracy
        if (occurrences > count) return false;
    }
    
    switch (frequency) {
      case 'no-repeat':
        return rule.specificDate ? isSameDay(new Date(rule.specificDate), date) : false;
      
      case 'daily':
        return diff % interval === 0;

      case 'weekly':
        if (!byDay?.includes(dayOfWeek)) return false;
        // This check is simplified. A more robust check would count week intervals from a start date.
        return true;

      case 'monthly':
        if (byMonthDay !== dayOfMonth) return false;
        const monthDiff = (getYear(date) - getYear(ruleStartDate)) * 12 + (getMonth(date) - getMonth(ruleStartDate));
        return monthDiff >= 0 && monthDiff % interval === 0;

      case 'yearly':
        if (byMonthDay !== dayOfMonth || getMonth(ruleStartDate) !== getMonth(date)) return false;
        const yearDiff = getYear(date) - getYear(ruleStartDate);
        return yearDiff >= 0 && yearDiff % interval === 0;
        
      default:
        return false;
    }
  });

  if (applicableRules.length === 0) {
    return [];
  }

  const slots: string[] = [];
  const slotDuration = 60; // Assuming 60 minute slots for now

  applicableRules.forEach(rule => {
    let currentTime = parse(rule.startTime, 'HH:mm', new Date());
    const endTime = parse(rule.endTime, 'HH:mm', new Date());

    while (isBefore(currentTime, endTime)) {
      slots.push(format(currentTime, 'HH:mm'));
      currentTime = addMinutes(currentTime, slotDuration);
    }
  });
  
  const bookedSlots = existingAppointments
    .filter(appt => isSameDay(new Date(appt.startTime), date) && appt.status !== 'cancelado')
    .map(appt => format(new Date(appt.startTime), 'HH:mm'));
    
  const blockedTimeIntervals = blockedSlots
    .filter(slot => isSameDay(new Date(slot.startTime), date))
    .map(slot => ({
        start: parseISO(slot.startTime),
        end: parseISO(slot.endTime)
    }));

  // Sort and remove duplicates, and filter out booked slots
  return [...new Set(slots)]
    .filter(slot => {
        const slotTime = parse(slot, 'HH:mm', date);
        const isBooked = bookedSlots.includes(slot);
        const isBlocked = blockedTimeIntervals.some(interval => 
            areIntervalsOverlapping(
                { start: slotTime, end: addMinutes(slotTime, slotDuration) },
                interval,
                { inclusive: true }
            )
        );
        return !isBooked && !isBlocked;
    })
    .sort();
}
