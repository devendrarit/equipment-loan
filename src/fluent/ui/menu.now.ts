import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { loanAdmin, loanUser } from '../security/roles.now'

export const equipmentLoanMenu = ApplicationMenu({
    $id: Now.ID['equipment-loan-menu'],
    title: 'Equipment Loan',
    hint: 'Track equipment loans',
    roles: [loanUser, loanAdmin],
    active: true,
})

Record({
    $id: Now.ID['equipment-loan-all-loans'],
    table: 'sys_app_module',
    data: {
        title: 'All Loans',
        application: equipmentLoanMenu,
        link_type: 'LIST',
        name: 'x_idfcf_eqloan_loan',
        hint: 'View all loans',
        active: true,
        order: 100,
    },
})
