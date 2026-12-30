# Understand action cleanup

[Back to Use gameplay actions](/docs/guides/gameplay-actions).

Owner destruction/disable/failure, scene disposal, and successful reload remove
owned operations, voices, callback references and subscriptions. Removed targets cancel referring actions and
queued completion callbacks. Failed reload retains the previous owner's actions.
Callbacks can enqueue new actions without blocking the action scheduler.

## Diagnose a missing completion

First check whether the script that started the action is still enabled. Then check whether its target still exists. For example, deleting a door during an opening tween can remove the callback that would unlock the next room. Keep essential recovery logic on a surviving owner and handle target removal separately.

If a script edit fails to load and movement continues, inspect the Console for the reload error before starting another action. The previous behavior can still own the first one.
