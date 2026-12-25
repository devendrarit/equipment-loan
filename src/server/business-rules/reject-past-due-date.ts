import { gs, GlideDateTime, GlideRecord } from '@servicenow/glide'

export function rejectPastDueDate(current: GlideRecord<'x_idfcf_eqloan_loan'>) {
    const dueDate = current.getValue('due_date')
    if (!dueDate) return // the mandatory setting on the field covers empty values

    // Today in the user's time zone. Both values are yyyy-MM-dd, so they compare as strings.
    const today = new GlideDateTime().getDisplayValueInternal().substring(0, 10)

    if (dueDate < today) {
        gs.addErrorMessage('Due date cannot be in the past. Choose today or a later date.')
        current.setAbortAction(true)
    }
}
