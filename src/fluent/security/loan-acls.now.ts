import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { loanAdmin, loanUser } from './roles.now'

// Loan admins also pass this rule, because loan_admin contains loan_user.
Acl({
    $id: Now.ID['loan-create'],
    type: 'record',
    table: 'x_idfcf_eqloan_loan',
    operation: 'create',
    decisionType: 'allow',
    roles: [loanUser],
    adminOverrides: true,
    description: 'Loan users and loan admins can create loans',
})

Acl({
    $id: Now.ID['loan-read-own'],
    type: 'record',
    table: 'x_idfcf_eqloan_loan',
    operation: 'read',
    decisionType: 'allow',
    roles: [loanUser],
    // "Borrower is (dynamic) Me", using the platform's built-in Me filter option
    condition: 'borrowerDYNAMIC90d1921e5f510100a9ad2572f2b477fe',
    adminOverrides: true,
    description: 'Loan users can read loans where they are the borrower',
})

Acl({
    $id: Now.ID['loan-read-all'],
    type: 'record',
    table: 'x_idfcf_eqloan_loan',
    operation: 'read',
    decisionType: 'allow',
    roles: [loanAdmin],
    adminOverrides: true,
    description: 'Loan admins can read all loans',
})

Acl({
    $id: Now.ID['loan-write'],
    type: 'record',
    table: 'x_idfcf_eqloan_loan',
    operation: 'write',
    decisionType: 'allow',
    roles: [loanAdmin],
    adminOverrides: true,
    description: 'Loan admins can update all loans',
})

Acl({
    $id: Now.ID['loan-delete'],
    type: 'record',
    table: 'x_idfcf_eqloan_loan',
    operation: 'delete',
    decisionType: 'allow',
    roles: [loanAdmin],
    adminOverrides: true,
    description: 'Loan admins can delete all loans',
})
