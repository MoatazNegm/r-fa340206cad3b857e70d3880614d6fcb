# Stand-ins used by harness/load.js (the real code is outside this extract)

| name | meaning | sample |
|---|---|---|
| orderDate / setOrderDate | the form's date state. Loading a record does `setOrderDate(record.orderDate \|\| today)`, nothing else | `'2026-03-10T09:15:00.000Z'` |
| Save | sends `orderDate` (the state) as it is | the same string |
| editStatus | `{ isFrozen: boolean }` | `{ isFrozen: false }` |
| editingOrderId | id of the open record, or null | `'o1'` |
| activeTab | `'new' \| 'logged' \| 'blanket' \| 'stock'` | `'new'` |
| deliveryInputMode | `'days' \| 'date'` | `'days'` |
| targetDeliveryDays / setTargetDeliveryDays | number of days | `30` |
| targetDeliveryDate / setTargetDeliveryDate | `'YYYY-MM-DD'` | `'2026-04-09'` |

The browser's date field, as the harness models it: a `value` that is not exactly `YYYY-MM-DD` is shown empty; an
empty required field blocks Save; a shown day later than `max` blocks Save.
