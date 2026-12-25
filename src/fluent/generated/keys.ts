import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '79bc3ef523f94f0fba8df57f025bc572'
                    }
                    'equipment-loan-all-loans': {
                        table: 'sys_app_module'
                        id: 'c88aefb9eef545a383504d19611eaec3'
                    }
                    'equipment-loan-menu': {
                        table: 'sys_app_application'
                        id: 'c46fcd7a58fe4f6f9b263cc1ed41c1d0'
                    }
                    'loan-create': {
                        table: 'sys_security_acl'
                        id: '27dd2e8ca1484fa4ba786d30e3ad61b9'
                    }
                    'loan-delete': {
                        table: 'sys_security_acl'
                        id: 'eb8f355e3b8446bfa2714814db521cfd'
                    }
                    'loan-read-all': {
                        table: 'sys_security_acl'
                        id: '292a11c6d02647c2b47c08640dc7df58'
                    }
                    'loan-read-own': {
                        table: 'sys_security_acl'
                        id: 'e9c453bb0d7647dca207e9d22839fc07'
                    }
                    'loan-write': {
                        table: 'sys_security_acl'
                        id: '113262be93824e609b069257e2738060'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '94b5d2b9af3f408fa17967d6555cf512'
                    }
                    'reject-past-due-date': {
                        table: 'sys_script'
                        id: '75dc8c116f964885b7d0dba3c9f9284b'
                    }
                    'src_server_business-rules_reject-past-due-date_ts': {
                        table: 'sys_module'
                        id: '62a6f5fcf9bf4b9d87803540a4105426'
                    }
                }
                composite: [
                    {
                        table: 'sys_ui_element'
                        id: '06287ba250224617ab56da21ee87cdb3'
                        key: {
                            sys_ui_section: {
                                id: 'd3250e55695c4c8784125ed927f185aa'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    caption: 'Loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0daf922ccefb4336964eba64ec29f34d'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'item'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0fb26ad0fc8c46e8800c9d5ce805fa99'
                        key: {
                            sys_ui_section: {
                                id: 'd3250e55695c4c8784125ed927f185aa'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    caption: 'Loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'due_date'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '123db493e13241ed99718a7316a8710f'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'borrower'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1397d775e1dd417f873b542fd2b4ca28'
                        key: {
                            sys_ui_section: {
                                id: 'd3250e55695c4c8784125ed927f185aa'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    caption: 'Loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '26c00017291d4a0fb17f479b2029e50f'
                        key: {
                            sys_security_acl: 'e9c453bb0d7647dca207e9d22839fc07'
                            sys_user_role: {
                                id: 'a072c4892f8a401aaad33b24ecbe3670'
                                key: {
                                    name: 'x_idfcf_eqloan.loan_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '29541f517f7d4f1c9a02125660432639'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2dffa0901e184b9e904a750c89dcee62'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'status'
                            value: 'returned'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '2ff0173a94b74413b277c182b692036d'
                        key: {
                            role: {
                                id: 'c64f2b7a8e4f424e8f827bc6c43c2c30'
                                key: {
                                    name: 'x_idfcf_eqloan.loan_admin'
                                }
                            }
                            contains: {
                                id: 'a072c4892f8a401aaad33b24ecbe3670'
                                key: {
                                    name: 'x_idfcf_eqloan.loan_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '3ac2e3ef4aa3416683c530b023ce9f85'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3fd8f1474ae4430c8d406e26a1029fb8'
                        key: {
                            list_id: {
                                id: '3ac2e3ef4aa3416683c530b023ce9f85'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '403cc4e54b634627bc69f26db975e91a'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'status'
                            value: 'on_loan'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4f7a3523c1264500a06cca7d361c663b'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'borrower'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5e52c12d931d485b8456d9105d43b795'
                        key: {
                            sys_ui_section: {
                                id: 'd3250e55695c4c8784125ed927f185aa'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    caption: 'Loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'borrower'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '60c107b41208407086f01433cdc12e16'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'status'
                            value: 'requested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6c1339eebe6d4f949acb042f3079ca1f'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'due_date'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6de8bec8361b4ae994022b9a9a606c94'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '70687e47aa6141aea4f8756bf4a96b9d'
                        key: {
                            sys_security_acl: '113262be93824e609b069257e2738060'
                            sys_user_role: {
                                id: 'c64f2b7a8e4f424e8f827bc6c43c2c30'
                                key: {
                                    name: 'x_idfcf_eqloan.loan_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '81b8c4a0d4c4413bac7bc3f27b05e5a7'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '83a8040459de443db9ca6a7d0d347d10'
                        key: {
                            sys_ui_section: {
                                id: 'd3250e55695c4c8784125ed927f185aa'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    caption: 'Loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'item'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '85ddf2a8a3684b24b472a23d1cdc700b'
                        key: {
                            sys_security_acl: '27dd2e8ca1484fa4ba786d30e3ad61b9'
                            sys_user_role: {
                                id: 'a072c4892f8a401aaad33b24ecbe3670'
                                key: {
                                    name: 'x_idfcf_eqloan.loan_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '92a0cf88c34b4be8a99517b937b1c44d'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9620a83cabee483fba7fdbeb6d62140c'
                        key: {
                            sys_security_acl: 'eb8f355e3b8446bfa2714814db521cfd'
                            sys_user_role: {
                                id: 'c64f2b7a8e4f424e8f827bc6c43c2c30'
                                key: {
                                    name: 'x_idfcf_eqloan.loan_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96da658c2e7248669c5b8f22c2445100'
                        key: {
                            sys_ui_section: {
                                id: 'd3250e55695c4c8784125ed927f185aa'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    caption: 'Loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9979e546e9924e23bddd3b8eab2eb62d'
                        key: {
                            list_id: {
                                id: '3ac2e3ef4aa3416683c530b023ce9f85'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'borrower'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9b060a3bf27c4776bb0b43a79dcf498d'
                        key: {
                            list_id: {
                                id: '3ac2e3ef4aa3416683c530b023ce9f85'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'item'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'a072c4892f8a401aaad33b24ecbe3670'
                        key: {
                            name: 'x_idfcf_eqloan.loan_user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a92d68f35ff84986b1dc8c2eb34638df'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b0be763257d04606a8e177319e5898a9'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b4acbb9a48de4984bf2e420e8dbbc1b9'
                        key: {
                            list_id: {
                                id: '3ac2e3ef4aa3416683c530b023ce9f85'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'due_date'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'bd63abf870954cf39b37532146d4a150'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'beae4a5bf1204b3c8f3b10a081f5ac3f'
                        key: {
                            sys_ui_form: {
                                id: 'bd63abf870954cf39b37532146d4a150'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'd3250e55695c4c8784125ed927f185aa'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    caption: 'Loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'c64f2b7a8e4f424e8f827bc6c43c2c30'
                        key: {
                            name: 'x_idfcf_eqloan.loan_admin'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ca02a070055644ecb87f991df0fed509'
                        key: {
                            sys_security_acl: '292a11c6d02647c2b47c08640dc7df58'
                            sys_user_role: {
                                id: 'c64f2b7a8e4f424e8f827bc6c43c2c30'
                                key: {
                                    name: 'x_idfcf_eqloan.loan_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'd3250e55695c4c8784125ed927f185aa'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            caption: 'Loan'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd8b6d5fc5cc54c1ca6f43b64265ca6b7'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e119b5feba244d7aa737799617b46e45'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eb0f5c419bf14d50ac7516569d3ee57d'
                        key: {
                            name: 'x_idfcf_eqloan_loan'
                            element: 'due_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ee37430c0b0a44a18e6c6b6fcb30ccde'
                        key: {
                            sys_ui_section: {
                                id: 'd3250e55695c4c8784125ed927f185aa'
                                key: {
                                    name: 'x_idfcf_eqloan_loan'
                                    caption: 'Loan'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                ]
            }
        }
    }
}
