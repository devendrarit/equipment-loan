import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

export const loanUser = Role({
    name: 'x_idfcf_eqloan.loan_user',
    description: 'Can create equipment loans and read loans where they are the borrower',
})

export const loanAdmin = Role({
    name: 'x_idfcf_eqloan.loan_admin',
    description: 'Can create, read, update and delete all equipment loans',
    containsRoles: [loanUser],
})
