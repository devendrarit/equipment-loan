# Equipment Loan

A small ServiceNow app for tracking borrowed equipment such as laptops and projectors. It was built as a learning exercise with the ServiceNow SDK and Claude Code.

## What it does

- **Loan records.** Each loan has an item, a borrower, a due date and a status: Requested, On loan or Returned. New loans start as Requested, and the borrower defaults to the logged-in user.
- **Due date check.** A loan can't be saved with a due date in the past. The check runs only when the due date changes, so an overdue loan can still be marked Returned.
- **Role-based access.** What people can do depends on their role:

| Role | Create | Read | Update | Delete |
| --- | --- | --- | --- | --- |
| `x_1234_eqloan.loan_user` | Yes | Loans where they are the borrower | No | No |
| `x_1234_eqloan.loan_admin` | Yes | All loans | Yes | Yes |

- **Navigation.** An **Equipment Loan** menu opens a list of loans.

## How it was built

I described the app to [Claude Code](https://code.claude.com/docs/en/overview) in plain English, one step at a time: the table and menu, then the due date rule, then the roles and access rules. Claude Code wrote the source code in Fluent, the TypeScript-based language of the [ServiceNow SDK](https://github.com/ServiceNow/sdk). The SDK (version 4.15.0) turns that code into ServiceNow records and installs them on an instance.

| Path | Contents |
| --- | --- |
| `src/fluent/tables` | Loan table |
| `src/fluent/business-rules` | When the due date rule runs |
| `src/server/business-rules` | The script behind the due date rule |
| `src/fluent/security` | Roles and access controls |
| `src/fluent/ui` | Form, list and menu |
| `now.config.json` | App name and scope |

## Install it

You need:

- [Node.js](https://nodejs.org/en/download) 20.18 or later
- A non-production ServiceNow instance where you are an admin, such as a [Personal Developer Instance](https://developer.servicenow.com)

### 1. Get the code

```bash
git clone https://github.com/devendrarit/equipment-loan.git
cd equipment-loan
npm install
```

Without Git, choose **Code > Download ZIP** on GitHub, unzip it and run `npm install` in that folder.

### 2. Set your scope prefix

The scope `x_1234_eqloan` is a placeholder. Replace it before you install:

1. On your instance, enter `sys_properties.list` in the navigator and open `glide.appcreator.company.code`. Its value is your prefix.
2. In your editor, replace every `x_1234_eqloan` with `x_<your-prefix>_eqloan` in the `src` folder and in `now.config.json`. The full scope name can have at most 18 characters.

### 3. Build and install

```bash
npx now-sdk build
npx now-sdk auth --add https://<your-instance>.service-now.com --type basic --alias dev
npx now-sdk auth --use dev
npx now-sdk install
```

Enter your instance username and password when the `auth` command asks for them. Don't save them in this project.

## Try it

1. Refresh your instance and search for **Equipment Loan** in the navigator.
2. Create a loan due next week. It should save as Requested.
3. Create a loan due yesterday. It should be rejected.
4. Impersonate a user who has only the `loan_user` role. They should see only their own loans.
