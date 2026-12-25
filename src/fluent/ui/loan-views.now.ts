import '@servicenow/sdk/global'
import { Form, List, default_view } from '@servicenow/sdk/core'

Form({
    table: 'x_idfcf_eqloan_loan',
    view: default_view,
    sections: [
        {
            caption: 'Loan',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'item', type: 'table_field' },
                        { field: 'borrower', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'due_date', type: 'table_field' },
                        { field: 'status', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

List({
    table: 'x_idfcf_eqloan_loan',
    view: default_view,
    columns: ['item', 'borrower', 'due_date', 'status'],
})
