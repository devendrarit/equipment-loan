import '@servicenow/sdk/global'
import { ChoiceColumn, DateColumn, ReferenceColumn, StringColumn, Table } from '@servicenow/sdk/core'

export const x_idfcf_eqloan_loan = Table({
    name: 'x_idfcf_eqloan_loan',
    label: 'Loan',
    display: 'item',
    schema: {
        item: StringColumn({ label: 'Item', mandatory: true, maxLength: 100 }),
        borrower: ReferenceColumn({
            label: 'Borrower',
            referenceTable: 'sys_user',
            mandatory: true,
            default: 'javascript:gs.getUserID()',
        }),
        due_date: DateColumn({ label: 'Due date', mandatory: true }),
        status: ChoiceColumn({
            label: 'Status',
            dropdown: 'dropdown_without_none',
            choices: {
                requested: { label: 'Requested', sequence: 0 },
                on_loan: { label: 'On loan', sequence: 1 },
                returned: { label: 'Returned', sequence: 2 },
            },
            default: 'requested',
        }),
    },
})
