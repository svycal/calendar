---
'@savvycal/calendar': patch
---

Remove the ARIA `columnheader` role from day, resource, and month headers. The calendar uses a named region, so its headers don't have the table rows that this role requires. Header text and interactive controls remain accessible.

Make the named scroll container keyboard focusable even when there are no events or interactive headers.
