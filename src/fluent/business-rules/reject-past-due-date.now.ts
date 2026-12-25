import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { rejectPastDueDate } from '../../server/business-rules/reject-past-due-date'

BusinessRule({
    $id: Now.ID['reject-past-due-date'],
    name: 'Reject past due date',
    description: 'Rejects a loan whose due date is in the past. Runs only when the due date changes, so overdue loans can still be returned.',
    table: 'x_idfcf_eqloan_loan',
    when: 'before',
    action: ['insert', 'update'],
    filterCondition: 'due_dateVALCHANGES',
    order: 100,
    active: true,
    script: rejectPastDueDate,
})
