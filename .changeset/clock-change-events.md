---
'@savvycal/calendar': patch
---

Show events, busy times, and selections that run across the end of daylight saving time when their end reads earlier than their start, such as 1:45 am EDT to 1:15 am EST. They were left out of `DayGridView` and `ResourceGridView`, and are now drawn from their start to the clock change.
